package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.Message;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface MessageRepository extends MongoRepository<Message, String> {
    List<Message> findAllByOrderBySubmittedDateDesc();
}
