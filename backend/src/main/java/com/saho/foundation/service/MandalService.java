package com.saho.foundation.service;

import com.saho.foundation.dto.MandalDTO;
import com.saho.foundation.entity.District;
import com.saho.foundation.entity.Mandal;
import com.saho.foundation.repository.DistrictRepository;
import com.saho.foundation.repository.MandalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MandalService {

    private final MandalRepository mandalRepository;
    private final DistrictRepository districtRepository;

    public List<MandalDTO> getMandalsByDistrictId(Long districtId) {
        return mandalRepository.findByDistrictIdOrderByName(districtId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public MandalDTO getMandalById(Long id) {
        return mandalRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("Mandal not found with id: " + id));
    }

    @Transactional
    public MandalDTO createMandal(MandalDTO dto) {
        District district = districtRepository.findById(dto.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found with id: " + dto.getDistrictId()));

        Mandal mandal = new Mandal();
        mandal.setName(dto.getName());
        mandal.setDistrict(district);
        Mandal saved = mandalRepository.save(mandal);
        return toDTO(saved);
    }

    private MandalDTO toDTO(Mandal mandal) {
        MandalDTO dto = new MandalDTO();
        dto.setId(mandal.getId());
        dto.setName(mandal.getName());
        dto.setDistrictId(mandal.getDistrict().getId());
        dto.setDistrictName(mandal.getDistrict().getName());
        return dto;
    }
}
