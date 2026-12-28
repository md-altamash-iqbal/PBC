package com.perfectbuilding.backend.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.nio.file.*;

@RestController
public class AttachmentController {
    private final Path root;

    public AttachmentController(@Value("${app.upload.dir}") String path) {
        root = Path.of(path).toAbsolutePath().normalize();
    }

    @GetMapping("/uploads/{name}")
    public ResponseEntity<FileSystemResource> download(@PathVariable String name) {
        if (!name.matches("[a-fA-F0-9-]{36}[_.][a-zA-Z0-9_.-]+")) return ResponseEntity.notFound().build();
        Path file = root.resolve(name);
        if (!Files.isRegularFile(file, LinkOption.NOFOLLOW_LINKS)) return ResponseEntity.notFound().build();
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_OCTET_STREAM)
            .header(HttpHeaders.CONTENT_DISPOSITION, ContentDisposition.attachment().filename(name).build().toString())
            .body(new FileSystemResource(file));
    }
}
