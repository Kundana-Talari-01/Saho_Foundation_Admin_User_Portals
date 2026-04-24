package com.saho.foundation.service;

import com.saho.foundation.dto.DistrictDTO;
import com.saho.foundation.entity.District;
import com.saho.foundation.entity.State;
import com.saho.foundation.repository.DistrictRepository;
import com.saho.foundation.repository.StateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DistrictService {

    private final DistrictRepository districtRepository;
    private final StateRepository stateRepository;

    public List<DistrictDTO> getDistrictsByStateId(Long stateId) {
        return districtRepository.findByStateIdOrderByName(stateId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public DistrictDTO getDistrictById(Long id) {
        return districtRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("District not found with id: " + id));
    }

    @Transactional
    public DistrictDTO createDistrict(DistrictDTO dto) {
        State state = stateRepository.findById(dto.getStateId())
                .orElseThrow(() -> new RuntimeException("State not found with id: " + dto.getStateId()));

        District district = new District();
        district.setName(dto.getName());
        district.setState(state);
        District saved = districtRepository.save(district);
        return toDTO(saved);
    }

    private DistrictDTO toDTO(District district) {
        DistrictDTO dto = new DistrictDTO();
        dto.setId(district.getId());
        dto.setName(district.getName());
        dto.setStateId(district.getState().getId());
        dto.setStateName(district.getState().getName());
        return dto;
    }
}
