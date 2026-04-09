package com.klu.DtoMapperEx.service;

import com.klu.DtoMapperEx.model.User;


public interface UserService {
	
    public User createUser(User user);
    public User getUser(int userId);

}
