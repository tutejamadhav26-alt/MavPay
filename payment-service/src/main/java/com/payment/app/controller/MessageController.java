package com.payment.app.controller;

import com.payment.app.model.MessageNotification;
import com.payment.app.repository.MessageRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    private final MessageRepository messageRepository;

    public MessageController(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    @GetMapping
    public List<MessageNotification> getAllMessages() {
        return messageRepository.findAllByOrderByTimestampDesc();
    }
}
