package com.businessos.portfolio.controller;

import com.businessos.portfolio.model.Setting;
import com.businessos.portfolio.service.SettingService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/settings")
@CrossOrigin(origins = "*", maxAge = 3600)
public class SettingController {

    private final SettingService settingService;

    public SettingController(SettingService settingService) {
        this.settingService = settingService;
    }

    @GetMapping
    public ResponseEntity<Setting> getSettings() {
        return ResponseEntity.ok(settingService.getSettings());
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Setting> updateSettings(@RequestBody Setting settings) {
        return ResponseEntity.ok(settingService.updateSettings(settings));
    }
}
