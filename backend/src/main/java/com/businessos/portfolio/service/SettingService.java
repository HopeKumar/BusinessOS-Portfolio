package com.businessos.portfolio.service;

import com.businessos.portfolio.model.Setting;
import com.businessos.portfolio.repository.SettingRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Optional;

@Service
public class SettingService {

    private final SettingRepository settingRepository;

    public SettingService(SettingRepository settingRepository) {
        this.settingRepository = settingRepository;
    }

    public Setting getSettings() {
        return settingRepository.findAll().stream().findFirst().orElseGet(() -> {
            // Save a default settings if none exists
            Setting defaultSettings = Setting.builder()
                    .websiteTitle("BusinessOS — Intelligent Business Engineering")
                    .seoDescription("We don't sell websites. We engineer intelligent businesses.")
                    .socialLinks(new HashMap<>())
                    .contactInfo(new HashMap<>())
                    .footerText("© BusinessOS. All rights reserved.")
                    .resumeUrl("#")
                    .build();
            return settingRepository.save(defaultSettings);
        });
    }

    public Setting updateSettings(Setting updatedSetting) {
        Setting existing = getSettings();
        existing.setWebsiteTitle(updatedSetting.getWebsiteTitle());
        existing.setSeoDescription(updatedSetting.getSeoDescription());
        existing.setSocialLinks(updatedSetting.getSocialLinks());
        existing.setContactInfo(updatedSetting.getContactInfo());
        existing.setFooterText(updatedSetting.getFooterText());
        existing.setResumeUrl(updatedSetting.getResumeUrl());
        return settingRepository.save(existing);
    }
}
