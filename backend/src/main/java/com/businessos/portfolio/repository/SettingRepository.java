package com.businessos.portfolio.repository;

import com.businessos.portfolio.model.Setting;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface SettingRepository extends MongoRepository<Setting, String> {
}
