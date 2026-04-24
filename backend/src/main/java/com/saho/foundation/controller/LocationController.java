package com.saho.foundation.controller;

import com.saho.foundation.dto.ApiResponse;
import com.saho.foundation.dto.DistrictDTO;
import com.saho.foundation.dto.MandalDTO;
import com.saho.foundation.dto.StateDTO;
import com.saho.foundation.dto.VillageDTO;
import com.saho.foundation.service.DistrictService;
import com.saho.foundation.service.MandalService;
import com.saho.foundation.service.StateService;
import com.saho.foundation.service.VillageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/locations")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LocationController {

    private final StateService stateService;
    private final DistrictService districtService;
    private final MandalService mandalService;
    private final VillageService villageService;

    @GetMapping("/states")
    public ResponseEntity<ApiResponse<List<StateDTO>>> getAllStates() {
        List<StateDTO> states = stateService.getAllStates();
        return ResponseEntity.ok(ApiResponse.success(states));
    }

    @GetMapping("/districts/by-state/{stateId}")
    public ResponseEntity<ApiResponse<List<DistrictDTO>>> getDistrictsByState(@PathVariable Long stateId) {
        List<DistrictDTO> districts = districtService.getDistrictsByStateId(stateId);
        return ResponseEntity.ok(ApiResponse.success(districts));
    }

    @GetMapping("/mandals/by-district/{districtId}")
    public ResponseEntity<ApiResponse<List<MandalDTO>>> getMandalsByDistrict(@PathVariable Long districtId) {
        List<MandalDTO> mandals = mandalService.getMandalsByDistrictId(districtId);
        return ResponseEntity.ok(ApiResponse.success(mandals));
    }

    @GetMapping("/villages/by-mandal/{mandalId}")
    public ResponseEntity<ApiResponse<List<VillageDTO>>> getVillagesByMandal(@PathVariable Long mandalId) {
        List<VillageDTO> villages = villageService.getVillagesByMandalId(mandalId);
        return ResponseEntity.ok(ApiResponse.success(villages));
    }
}
