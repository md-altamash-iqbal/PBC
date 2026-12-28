package com.perfectbuilding.backend.service;

import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.*;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class LeadNotifications {
    private final ObjectProvider<JavaMailSender> mail;
    private final String recipient;
    private final String sender;

    public LeadNotifications(ObjectProvider<JavaMailSender> mail,
                             @Value("${PBC_NOTIFY_TO:}") String recipient,
                             @Value("${PBC_NOTIFY_FROM:}") String sender) {
        this.mail = mail;
        this.recipient = recipient;
        this.sender = sender;
    }

    public void notifyAdmin(String type, Long id) {
        if (recipient.isBlank() || sender.isBlank()) return;
        try {
            JavaMailSender client = mail.getIfAvailable();
            if (client == null) return;
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(sender);
            message.setTo(recipient);
            message.setSubject("PBC | New " + type + " #" + id);
            message.setText("Open the PBC admin dashboard to review this " + type + ".");
            client.send(message);
        } catch (RuntimeException ex) {
            LoggerFactory.getLogger(getClass()).warn("Notification failed for {} #{}", type, id);
        }
    }
}
