package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.AnalyticsRecord;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface AnalyticsRepository extends MongoRepository<AnalyticsRecord, String> {
    long countByEventType(String eventType);
    List<AnalyticsRecord> findTop50ByOrderByTimestampDesc();
}
