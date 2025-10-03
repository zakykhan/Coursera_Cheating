# FE Code Review Interview

## Timeline

**First 10 minutes**: While your interviewer sets up the pull request, take this time to read through this sheet, and if time permits, look at the [pre-existing code base](https://github.com/webedx-spark/code-review-exercise/tree/main/react-tsx) on GitHub.

**Following 40 minutes**: Review the pull request and leave comments as you would in a regular code review.

## Task

At Coursera, every engineer's code change is code reviewed by another engineer, making it an important process to ensure code quality.

Your task is to conduct a code review in the next 50 minutes. The code review will consist of a revision [~100 LOC] created by a junior engineer on top of an existing codebase [~300 LOC] that models a backend system that can power an online course. The junior engineer is working off the current product specification, implementing V1:
- *We've heard from learners that purchasing multiple courses is tedious. To alleviate this, we want to provide learners the ability to purchase a bundle of courses at once.* 
- *For V1, we want the ability for Coursera administrators to have the functionality to create a `bundle`, which is an ordered list of courses. Learners should have the ability to purchase a bundle of courses. Bundles should be suggested when viewing courses. Bundles can have up to 100 courses. The deadline for V1 is the end of this sprint.*
- *In V2, we want the ability to **offer discounts on bundles**, as well as to support **purchasing a bundle directly from the course page**.*


## Notes and Guidance

- For brevity, the specifics of the implementation will not be production quality [for instance, we use an in memory map rather than a database]. Please assume the production quality replacement in these instances.
- Please feel free to ask for clarification on the existing codebase and product spec. We also suggest you to write down clarifications that were verbally exchanged. 
- This question is open-ended and we do not have a bank of “bugs” or “issues” that must be spotted. Instead, we have a list of suggestions to guide you through the question:
  - Refrain from focusing on syntax and style choices unless there are runtime implications.
  - Please feel free to go beyond the changes in the pull request; please make comments about the pre-existing codebase/product specification as needed.
  - Please do not assume the design and architecture of the code in the pull request have been set in stone: please raise issues as needed.

## Questions

- What kind of test cases are relevant for the code under review?
- How might we reduce the complexity of the code under review?
- How should error and edge case handling look like for the code under review?
- How well does the code under review meet the V1 product spec? Does it bake in any assumptions that makes meeting the V2 spec hard? 

## Evaluation

You will be evaluated on 3 criterias: 
1. Communication - Do the comments get the point across effectively?
2. Technical effectiveness - Do the comments help improve the code quality? 
3. High level thinking - Do the comments help improve the coherence of the code with the product specification?
