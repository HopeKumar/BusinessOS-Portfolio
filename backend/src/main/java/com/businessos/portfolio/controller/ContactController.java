package com.businessos.portfolio.controller;

import com.businessos.portfolio.dto.ContactRequest;
import com.businessos.portfolio.model.Message;
import com.businessos.portfolio.service.ContactService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ResponseEntity<?> submitContactRequest(
            @Valid @RequestBody ContactRequest contactRequest,
            HttpServletRequest request) {
        
        String ip = request.getRemoteAddr();
        String clientIdentifier = contactRequest.getEmail() + "@" + ip;

        if (contactService.checkRateLimit(clientIdentifier)) {
            return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                    .body(Map.of("error", "Too many requests. Please try again after 10 minutes."));
        }

        Message savedMessage = contactService.saveContactRequest(contactRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedMessage);
    }

    @GetMapping("/messages")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Message>> getAllMessages() {
        return ResponseEntity.ok(contactService.getAllMessages());
    }
}
