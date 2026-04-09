package com.klu.DtoMapperEx.repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.klu.DtoMapperEx.model.User;

public interface UserRepository extends JpaRepository<User, Integer> {

}
