package com.payment.app.repository;

import com.payment.app.model.MessageNotification;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends MongoRepository<MessageNotification, String> {
    List<MessageNotification> findAllByOrderByTimestampDesc();
}
