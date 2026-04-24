package com.saho.foundation.service;

import com.saho.foundation.dto.StateDTO;
import com.saho.foundation.entity.State;
import com.saho.foundation.repository.StateRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StateService {

    private final StateRepository stateRepository;

    public List<StateDTO> getAllStates() {
        return stateRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public StateDTO getStateById(Long id) {
        return stateRepository.findById(id)
                .map(this::toDTO)
                .orElseThrow(() -> new RuntimeException("State not found with id: " + id));
    }

    @Transactional
    public StateDTO createState(StateDTO dto) {
        if (stateRepository.existsByName(dto.getName())) {
            throw new RuntimeException("State already exists: " + dto.getName());
        }
        State state = new State();
        state.setName(dto.getName());
        State saved = stateRepository.save(state);
        return toDTO(saved);
    }

    private StateDTO toDTO(State state) {
        StateDTO dto = new StateDTO();
        dto.setId(state.getId());
        dto.setName(state.getName());
        return dto;
    }
}
