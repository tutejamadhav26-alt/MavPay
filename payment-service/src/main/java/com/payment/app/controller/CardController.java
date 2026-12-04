package com.payment.app.controller;

import com.payment.app.model.Card;
import com.payment.app.repository.CardRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/cards")
public class CardController {

    private final CardRepository cardRepository;

    public CardController(CardRepository cardRepository) {
        this.cardRepository = cardRepository;
    }

    @GetMapping
    public List<Card> getAllCards() {
        return cardRepository.findAll();
    }

    @PostMapping
    public ResponseEntity<Card> createCard(@RequestBody Card card) {
        if (card.getCreatedAt() == null) {
            card.setCreatedAt(LocalDateTime.now());
        }
        Card savedCard = cardRepository.save(card);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedCard);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Card> updateCard(@PathVariable String id, @RequestBody Card updatedCard) {
        return cardRepository.findById(id).map(card -> {
            card.setType(updatedCard.getType());
            card.setNumber(updatedCard.getNumber());
            card.setHolder(updatedCard.getHolder());
            card.setLimit(updatedCard.getLimit());
            Card saved = cardRepository.save(card);
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCard(@PathVariable String id) {
        if (cardRepository.existsById(id)) {
            cardRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
