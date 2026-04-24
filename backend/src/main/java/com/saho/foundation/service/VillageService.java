package com.saho.foundation.service;

import com.saho.foundation.dto.VillageDTO;
import com.saho.foundation.entity.Mandal;
import com.saho.foundation.entity.Village;
import com.saho.foundation.repository.MandalRepository;
import com.saho.foundation.repository.VillageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class VillageService {

    private final VillageRepository villageRepository;
    private final MandalRepository mandalRepository;

    public List<VillageDTO> getVillagesByMandalId(Long mandalId) {
        return villageRepository.findByMandalIdOrderByName(mandalId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public VillageDTO getVillageById(Long id) {
        return villageRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Village not found with id: " + id));
    }

    @Transactional
    public VillageDTO createVillage(VillageDTO dto) {
        Mandal mandal = mandalRepository.findById(dto.getMandalId())
                .orElseThrow(() -> new RuntimeException("Mandal not found with id: " + dto.getMandalId()));

        Village village = new Village();
        village.setName(dto.getName());
        village.setMandal(mandal);
        Village saved = villageRepository.save(village);
        return toDTO(saved);
    }

    private VillageDTO toDTO(Village village) {
        VillageDTO dto = new VillageDTO();
        dto.setId(village.getId());
        dto.setName(village.getName());
        dto.setMandalId(village.getMandal().getId());
        dto.setMandalName(village.getMandal().getName());
        return dto;
    }
}
