package com.perfectbuilding.backend;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ActiveProfiles("test")
@SpringBootTest(properties={
    "spring.datasource.url=jdbc:h2:mem:workflow;DB_CLOSE_DELAY=-1",
    "spring.jpa.hibernate.ddl-auto=create-drop", "app.seed=false",
    "PBC_ADMIN_PASSWORD=example-only-for-isolated-test",
    "PBC_NOTIFY_TO=", "PBC_NOTIFY_FROM=", "app.upload.dir=target/test-uploads",
    "app.ai.gemini.api-key=", "app.ai.openai.api-key="})
@AutoConfigureMockMvc
class WorkflowTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;

    String token() throws Exception {
        MvcResult login = mvc.perform(post("/api/v1/auth/login").contentType("application/json")
            .content("{\"username\":\"admin\",\"password\":\"example-only-for-isolated-test\"}"))
            .andExpect(status().isOk()).andReturn();
        return "Bearer " + json.readTree(login.getResponse().getContentAsString()).get("accessToken").asText();
    }

    @Test void dashboardPage() throws Exception {
        mvc.perform(get("/admin.html")).andExpect(status().isOk())
            .andExpect(content().string(org.hamcrest.Matchers.containsString("Admin sign-in")));
    }

    @Test void notification() {
        var sender = new org.springframework.mail.javamail.JavaMailSenderImpl() {
            org.springframework.mail.SimpleMailMessage received;
            @Override public void send(org.springframework.mail.SimpleMailMessage... messages) {
                received = messages[0];
            }
        };
        var factory = new org.springframework.beans.factory.support.DefaultListableBeanFactory();
        factory.registerSingleton("sender", sender);
        var notifications = new com.perfectbuilding.backend.service.LeadNotifications(
            factory.getBeanProvider(org.springframework.mail.javamail.JavaMailSender.class),
            "admin@example.org", "website@example.org");
        notifications.notifyAdmin("quote", 123L);
        org.junit.jupiter.api.Assertions.assertEquals("PBC | New quote #123", sender.received.getSubject());
    }

    @Test void access() throws Exception {
        mvc.perform(get("/api/v1/health")).andExpect(status().isOk());
        for (String path : new String[]{"inquiries","quotes","admin/dashboard","ai/history"}) {
            mvc.perform(get("/api/v1/"+path)).andExpect(status().isUnauthorized());
        }
        mvc.perform(post("/api/v1/projects")).andExpect(status().isUnauthorized());
        mvc.perform(post("/api/v1/inquiries").contentType("application/json").content("{}"))
            .andExpect(status().isBadRequest());
        mvc.perform(get("/api/v1/admin/dashboard").header("Authorization",token()))
            .andExpect(status().isOk()).andExpect(jsonPath("$.projects").isNumber());
    }

    @Test void inquiry() throws Exception {
        var created = mvc.perform(post("/api/v1/inquiries").contentType("application/json")
            .content("""
                {"name":"Demo","email":"test@example.org","phone":"1234567890","message":"Call me"}
                """)).andExpect(status().isCreated()).andExpect(jsonPath("$.status").value("NEW")).andReturn();
        long id = json.readTree(created.getResponse().getContentAsString()).get("id").asLong();
        mvc.perform(patch("/api/v1/admin/inquiries/"+id+"/status").header("Authorization",token())
            .contentType("application/json").content("{\"status\":\"CONTACTED\"}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("CONTACTED"));
    }

    @Test void attachment() throws Exception {
        byte[] bytes = "%PDF-1.4 test".getBytes();
        var output = mvc.perform(multipart("/api/v1/quotes")
            .file(new MockMultipartFile("files","plan.pdf","application/pdf",bytes))
            .param("name","Example").param("email","test@example.org").param("phone","1234567890")
            .param("projectType","Residential").param("location","Patna").param("description","Example"))
            .andExpect(status().isCreated()).andReturn();
        var quote = json.readTree(output.getResponse().getContentAsString());
        String path = quote.get("attachmentPaths").get(0).asText();
        mvc.perform(get(path)).andExpect(status().isUnauthorized());
        String bearer = token();
        mvc.perform(get(path).header("Authorization",bearer)).andExpect(status().isOk())
            .andExpect(content().bytes(bytes));
        mvc.perform(patch("/api/v1/admin/quotes/"+quote.get("id")+"/status").header("Authorization",bearer)
            .contentType("application/json").content("{\"status\":\"QUOTED\"}"))
            .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("QUOTED"));
    }

    @Test void catalog() throws Exception {
        String bearer = token();
        for(String resource : new String[]{"services","projects"}) {
            String payload = resource.equals("services") ? "{\"title\":\"Design\",\"slug\":\"design\"}" :
                "{\"title\":\"Design\",\"location\":\"Patna\",\"area\":\"1200\",\"category\":\"Residential\"}";
            String base = "/api/v1/"+resource;
            var saved = mvc.perform(post(base).header("Authorization",bearer).contentType("application/json")
                .content(payload)).andExpect(status().isCreated()).andReturn();
            String url = base+"/"+json.readTree(saved.getResponse().getContentAsString()).get("id");
            mvc.perform(put(url).header("Authorization",bearer).contentType("application/json")
                .content(payload.replace("Design","Revised"))).andExpect(status().isOk());
            mvc.perform(get(base)).andExpect(status().isOk()).andExpect(jsonPath("$[0].title").value("Revised"));
            mvc.perform(delete(url).header("Authorization",bearer)).andExpect(status().isNoContent());
        }
    }
}
