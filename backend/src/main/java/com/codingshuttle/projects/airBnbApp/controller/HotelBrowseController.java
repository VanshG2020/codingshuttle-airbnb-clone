package com.codingshuttle.projects.airBnbApp.controller;

import com.codingshuttle.projects.airBnbApp.dto.*;
import com.codingshuttle.projects.airBnbApp.service.HotelService;
import com.codingshuttle.projects.airBnbApp.service.InventoryService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/hotels")
@RequiredArgsConstructor
public class HotelBrowseController {

    private final InventoryService inventoryService;
    private final HotelService hotelService;

    @GetMapping("/search")
    @Operation(summary = "Search hotels", tags = {"Browse Hotels"})
    public ResponseEntity<Page<HotelPriceResponseDto>> searchHotels(@ModelAttribute HotelSearchRequest hotelSearchRequest) {

        validateDates(hotelSearchRequest.getStartDate(), hotelSearchRequest.getEndDate(), hotelSearchRequest.getRoomsCount());
        if (hotelSearchRequest.getCity() == null || hotelSearchRequest.getCity().isBlank() || hotelSearchRequest.getPage() == null || hotelSearchRequest.getPage() < 0 || hotelSearchRequest.getSize() == null || hotelSearchRequest.getSize() < 1 || hotelSearchRequest.getSize() > 100) throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "Invalid city or pagination");
        hotelSearchRequest.setCity(hotelSearchRequest.getCity().trim());
        var page = inventoryService.searchHotels(hotelSearchRequest);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/{hotelId}/info")
    @Operation(summary = "Get a hotel info by hotelId", tags = {"Browse Hotels"})
    public ResponseEntity<HotelInfoDto> getHotelInfo(@PathVariable Long hotelId, @ModelAttribute HotelInfoRequestDto hotelInfoRequestDto) {
        validateDates(hotelInfoRequestDto.getStartDate(), hotelInfoRequestDto.getEndDate(), hotelInfoRequestDto.getRoomsCount());
        return ResponseEntity.ok(hotelService.getHotelInfoById(hotelId, hotelInfoRequestDto));
    }

    private void validateDates(java.time.LocalDate start, java.time.LocalDate end, Number rooms) {
        if (start == null || end == null || start.isBefore(java.time.LocalDate.now()) || !end.isAfter(start) || end.isAfter(start.plusDays(90)) || rooms == null || rooms.longValue() < 1 || rooms.longValue() > 10) throw new org.springframework.web.server.ResponseStatusException(org.springframework.http.HttpStatus.BAD_REQUEST, "Choose valid dates (up to 90 nights) and 1–10 rooms");
    }
}
