package com.klu.DtoMapperEx.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.klu.DtoMapperEx.model.User;
import com.klu.DtoMapperEx.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {
	
	
	  @Autowired
	  private UserService userService;

	    @PostMapping
	    public User createUser(@RequestBody User user) {
	        return userService.createUser(user);
	    }

	    @GetMapping("/{userId}")
	    public User getUser(@PathVariable int userId) {
	        return userService.getUser(userId);
	    }

}
