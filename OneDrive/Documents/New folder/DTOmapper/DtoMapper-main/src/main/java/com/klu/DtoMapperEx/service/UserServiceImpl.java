package com.klu.DtoMapperEx.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.klu.DtoMapperEx.model.User;
import com.klu.DtoMapperEx.repository.UserRepository;

@Service
public class UserServiceImpl implements UserService {
	
	 @Autowired
	 private UserRepository userRepository;

	@Override
	public User createUser(User user) {
		// TODO Auto-generated methoulld stub
		return userRepository.save(user);
	}

	@Override
	public User getUser(int userId) {
		// TODO Auto-generated method stub
		return userRepository.getById(userId);
	}
	
	

}
