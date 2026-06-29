package com.businessos.portfolio.service;

import com.businessos.portfolio.dto.ContactRequest;
import com.businessos.portfolio.model.Message;
import com.businessos.portfolio.repository.MessageRepository;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class ContactService {

    private final MessageRepository messageRepository;
    
    // In-memory rate limiting by email / IP
    private final Map<String, List<Long>> submitLogs = new ConcurrentHashMap<>();
    private static final int MAX_SUBMITS_PER_WINDOW = 3;
    private static final long TIME_WINDOW_MS = 600000; // 10 minutes

    public ContactService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public boolean checkRateLimit(String clientIdentifier) {
        long now = System.currentTimeMillis();
        submitLogs.putIfAbsent(clientIdentifier, new CopyOnWriteArrayList<>());
        
        List<Long> timestamps = submitLogs.get(clientIdentifier);
        // Remove older timestamps outside of the 10 min window
        timestamps.removeIf(time -> (now - time) > TIME_WINDOW_MS);

        if (timestamps.size() >= MAX_SUBMITS_PER_WINDOW) {
            return true; // Rate limited
        }

        timestamps.add(now);
        return false;
    }

    public Message saveContactRequest(ContactRequest request) {
        Message message = Message.builder()
                .name(request.getName())
                .email(request.getEmail())
                .budget(request.getBudget())
                .details(request.getDetails())
                .submittedDate(new Date())
                .status("Pending")
                .build();
        
        return messageRepository.save(message);
    }

    public List<Message> getAllMessages() {
        return messageRepository.findAllByOrderBySubmittedDateDesc();
    }
}
