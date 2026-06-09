package com.hotelbooking.service.interfac;


import com.hotelbooking.dto.LoginRequest;
import com.hotelbooking.dto.Response;
import com.hotelbooking.entity.User;

public interface IUserService {

    Response register (User loginRequest);

    Response login(LoginRequest loginRequest);

    Response getAllUsers();

    Response getUserBookingHistory (String userId);

    Response deleteUser(String userId);

    Response getUserById(String userId);

    Response getMyInfo(String userId);
}