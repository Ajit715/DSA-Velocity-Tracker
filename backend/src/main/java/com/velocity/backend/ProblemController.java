package com.velocity.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate; // Ensure this is imported

import org.springframework.data.domain.Sort;
import java.util.List;

@RestController
@RequestMapping("/api/problems")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174"})
public class ProblemController {

    @Autowired
    private ProblemRepository repository;

    @GetMapping("/count")
    public long getProblemCount() {
        return repository.count();
    }

    @GetMapping
    public List<Problem> getAllProblems() {
        return repository.findAll(Sort.by(Sort.Direction.DESC, "dateSolved"));
    }

    @PostMapping
    public Problem addProblem(@RequestBody Problem problem) {
        problem.setDateSolved(LocalDate.now()); 
        return repository.save(problem);
    }
}