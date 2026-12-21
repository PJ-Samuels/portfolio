// Enter all your detials in this file
import type { ProjectDetail, WorkDetail } from "./types";
// Logo images
import logogradient from "./assets/logo.svg";
import logo from "./assets/logo2.svg";
// Profile Image
import profile from "./assets/headshot.jpg";
// Tech stack images
import html from "./assets/techstack/html.svg";
import css from "./assets/techstack/css.svg";
import sass from "./assets/techstack/sass.png";
import js from "./assets/techstack/js.svg";
import react from "./assets/techstack/react.svg";
import redux from "./assets/techstack/redux.png";
import tailwind from "./assets/techstack/tailwind.svg";
import bootstrap from "./assets/techstack/bootstrap.png";
import vscode from "./assets/techstack/vscode.svg";
import github from "./assets/techstack/github.svg";
import git from "./assets/techstack/git.svg";
import npm from "./assets/techstack/npm.svg";
import postman from "./assets/techstack/postman.svg";
import figma from "./assets/techstack/figma.svg";
import mongo from "./assets/techstack/mongodb.svg";
import cplus from "./assets/techstack/c++.svg";
import flutter from "./assets/techstack/flutter.svg";
import flask from "./assets/techstack/flask.svg";
import arduino from "./assets/techstack/arduino.svg";
import python from "./assets/techstack/python.svg";
import java from "./assets/techstack/java.svg";
import angular from "./assets/techstack/angular.svg";
import android from "./assets/techstack/android.svg";
import typescript from "./assets/techstack/ts.svg";
import firebase from "./assets/techstack/firebase.svg";
import express from "./assets/techstack/express.svg";
import node from "./assets/techstack/node.svg";
import postgres from "./assets/techstack/postgresql.svg";
import mysql from "./assets/techstack/mysql.svg";
import unity from "./assets/techstack/unity.svg";
import next from "./assets/techstack/nextjs-2.svg";
import aws from "./assets/techstack/aws.svg";
import azure from "./assets/techstack/azure.svg";
import swift from "./assets/techstack/swift.svg";
import reactnative from "./assets/techstack/react-native.svg";
import heroku from "./assets/techstack/heroku.svg";
import c from "./assets/techstack/clang.svg";
import csharp from "./assets/techstack/csharp.svg";
import graphql from "./assets/techstack/graphql.svg"
import bitbucket from "./assets/techstack/bitbucket.svg"
import intellij from "./assets/techstack/intellij.svg"
import sourcetree from "./assets/techstack/sourcetree.svg"
import spring from "./assets/techstack/spring.svg"
import selenium from "./assets/techstack/selenium.svg"
//add unity and next as well as aws ans azure, swift, react native heroku C and C#




// Porject Images
import projectImage1 from "./assets/projects/drake.png";
import gamevaultCover from "./assets/projects/gamevault-cover.jpg";
import vitalfix from "./assets/projects/vital.png";
import pixelman from "./assets/projects/pixelman.png";
import alpha from "./assets/projects/alpha-vantage.jpeg";
import projectImage3 from "./assets/projects/project3.jpg";
import projectImage5 from "./assets/projects/tinkercad1.png";
import fitnessFinder from "./assets/projects/fitness-finder.svg";
import photoshare from "./assets/projects/photoshare.svg";
import vitalfixCover from "./assets/projects/vitalfix-cover.jpg";

// Logos
export const logos = {
  logogradient: logogradient,
  logo: logo,
};

// Enter your Personal Details here
export const personalDetails = {
  name: "PJ Samuels",
  tagline: "I'm a Full-Stack Software Developer",
  img: profile,
  about: `Hey I'm Oliver 'PJ' Samuels, a Full-Stack and Mobile-App Web Developer. 
  I have a strong background in team collaborations and have successfully delivered and worked on various web development projects. 
  My current focus is on launching my career as a Full-Stack Web Developer, with ongoing projects in React and Angular. 
  Additionally, I'm developing a mobile app using React Native, Firebase and the RAWG API while working on a hardware project utilizing Arduino.`,
};

// Enter your Social Media URLs here
export const socialMediaUrl = {
  linkdein: "https://www.linkedin.com/in/pj-samuels/",
  github: "https://github.com/PJ-Samuels/",
  twitter: "https://twitter.com/",
  instagram: "https://www.instagram.com/",
};

export const workDetails: WorkDetail[] = [
  {
    Position: "Full-Stack Software Engineer",
    Company: `Freddie Mac`,
    Description: [
      `Modernized an internal web application by rewriting legacy Angular (v7)  to a modern Angular application (v19). By leveraging typescript and properly defining types, maintainability and readability of the code was significantly improved. Achieved faster and cleaner UI with smoother rendering for an improved user experience.`,
      `Develop the Early Call Fee mitigation system within ACIS (Agency Credit Insurance Structure) — an internal tool supporting the loan lifecycle from origination to transaction issuance — simplifying operations and enabling an estimated $200K–$300K in additional profit per submission`,
      `Decommissioned and retired legacy applications in collaboration with cross-functional teams, reducing maintenance costs, cutting expenses and enhancing overall system performance`,
      `Collaborated with a team to strategize migration of core internal and external facing applications (PMI Recon, TMI Claims, IMAGIN)  microservices to new AWS EKS cluster pods to new pipeline and infrastructures, aligning  with company standards and enabling the adoption of new technologies.`,
      `Provided production support for 10 critical applications, quickly resolving issues to minimize downtime and maintain business continuity.`,
      `Migrated legacy PostgreSQL and RESTful API calls to a GraphQL database and querying, enabling real-time data streaming and significantly improving query efficiency and response times.`,
      `Designed and implemented unit and automated testing frameworks across 6 modernized applications, improving test coverage, reducing manual effort, and ensuring faster, more reliable releases`,
      `Utilized Agile and SCRUM project development, leadership, adaptability, problem solving, production support, and cross-functional collaboration to deliver high-impact software solutions.`,
      `Delivered application updates using Angular, TypeScript, Java, Spring, and cloud technologies to enhance user experience.`],
    Location: "McLean, VA",
    Type: "Full-Time",
    Duration: "June 2024 - Present",
  },
  {
    Position: "Software Engineer",
    Company: `The Boardroom`,
    Description: [`Prototyped Blackboard and Canvas alternative featuring an AI assistant, designed for widespread academic use utilizing Next.js, Typescript, PostgreSQL, and AWS to develop a web and mobile applications that addresses issues with UI/UX of its competitors. \n`,
      `Collaborated with a team of 30 people resulting in the successful development of a web platform that attracted total investments exceeding $50,000, for widespread official use in numerous universities and colleges.\n`,
      `Worked closely with Full-Stack, Mobile app, and Machine Learning executives to enhance the long-term sustainability, usability, and future features of the platform.\n`],
    Location: "Remote",
    Type: "Part-Time",
    Duration: "Nov 2023 - May 2024",
  },
  {
    Position: "Software Engineer Intern",
    Company: `Nasdaq`,
    Description: [`Developed and prototyped conference meeting video web-application using HTML, CSS, JavaScript, PostgreSQL, GitLab, JSON, Flask-Python, and launched on to an AWS environment service with S3.`,
      `Used the Zoom API and jQuery UI to enable interactive, feature-rich group calls with captions, text, and pinned participants, enhancing the corporate user experience.`,
      `Collaborated with Audio-Visual team to develop long-term functionality for video-based boardroom web-app, for full company use in quarterly boardroom meetings, effectively replacing a 5-person team responsible for the meetings process resulting in annual savings exceeding $42,000 per year for the company.`],
    Location: "Boston, MA",
    Type: "Internship",
    Duration: "June 2022 - Aug 2022",
  },
  {
    Position: "Data Science Intern",
    Company: `CRACE Financial`,
    Description: [`Incorporated PCA and PCoA graphing to analyze the efficiency of groups generated from hierarchical clustering.`,
      `Conducted analysis on financial statement datasets, identifying anomalies and differences within each group, contributing to company improvements and decision-making processes.`,
      `Automated generation of PCA and PCoA graphs for efficient visualization of clustering groups using Python scripts with Matplotlib and pandas. Utilized Google Sheets for in-depth analysis and observations.`],
    Location: "Takoma Park, MD",
    Type: "Internship",
    Duration: "June 2021 - Aug 2021",
  },
  {
    Position: "Test Automation Intern",
    Company: "CRACE Financial",
    Description: [`Designed investor web-app working with JavaScript, CSS, X-path, basic Linux, and GitHub along with Selenium and Bootstrap.`,
      `Collaborated with developers to extend automated Selenium tests, ensuring smooth user authentication, bug-free functionality, contributing to the successful launch of the web-app.`,
      `Automated input validation, error detection, document uploads, and user sign-up processes, while refining the calendar page appearance, saving $16,000 annually and improving website testing for team efficiency.`],
    Location: "Takoma Park, MD",
    Type: "Internship",
    Duration: "June 2020 - Aug 2020",
  }

];

export const eduDetails: WorkDetail[] = [
  {
    Position: "Bachelor in Computer Science",
    Company: `Boston Univeristy`,
    Description: [`Courses: Full-Stack Development, Software Engineering, Mobile-App Development, Databases, 
    Probability in Computing, Geometric Algorithms, Fundamentals in Computing Systems, Computer Systems, Intro to Data Sciences`],
    Location: "Boston, MA",
    Type: "Full Time",
    Duration: "Aug 2020 -  May 2023",
  },
];

// Tech Stack and Tools
export const techStackDetails = {
  html: html,
  css: css,
  flask: flask,
  js: js,
  react: react,
  redux: redux,
  sass: sass,
  tailwind: tailwind,
  bootstrap: bootstrap,
  vscode: vscode,
  npm: npm,
  git: git,
  mongo: mongo,
  github: github,
  figma: figma,
  cplus: cplus,
  flutter: flutter,
  arduino: arduino,
  python: python,
  postman: postman,
  java: java,
  typescript: typescript,
  angular: angular,
  android: android,
  firebase: firebase,
  express: express,
  node: node,
  postgres: postgres,
  mysql: mysql,
  unity: unity,
  next: next,
  aws: aws,
  azure: azure,
  swift: swift,
  reactnative: reactnative,
  heroku: heroku,
  c: c,
  csharp: csharp,
  graphql: graphql,
  sourcetree: sourcetree,
  bitbucket: bitbucket,
  intellij: intellij,
  spring: spring,
  selenium: selenium,
};

// Enter your Project Details here
export const featuredProjectDetails: ProjectDetail[] = [
  {
    title: "GameVault",
    image: gamevaultCover,
    description: `A social iOS and Android app for rating and reviewing the video games you play. 
    Build your game shelf, follow friends, and see what they're playing. Available now on the App Store and Google Play.`,
    techstack: "React Native, Expo, TypeScript, AWS Lambda, API Gateway, Aurora DSQL, S3, Google Firebase, Clerk Authentication, IGDB API",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/GameVault",
    highlights: [
      "Serverless AWS backend (Lambda, API Gateway, Aurora DSQL)",
      "Clerk sign-in with Firebase security rules",
      "Reporting, blocking, and content filtering",
    ],
    links: [
      { label: "Website", href: "https://gamevaultapp.net", icon: "web" },
      { label: "App Store", href: "https://apps.apple.com/app/gamevault-rank-your-games/id6831722624", icon: "apple" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.gamevaultapp.gamevaultapp", icon: "googleplay" },
      { label: "Email", href: "mailto:gamevaultapp.info@gmail.com", icon: "email" },
    ],
  },
  {
    title: "Notified",
    image: projectImage1,
    description: `
    A music notification web and mobile app that keeps you updated with the latest music releases and artist updates. 
    Receive real-time banners, emails, and texts notifications when an artist releases a new album, feature or single. 
    Keep a list of favorite artists and receive notifications when they release new music.`,
    techstack: "React.js, PostgreSQL, Express.js, Node.js, Spotify API, Flutter",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/Notified-App",
  },

]
export const projectDetails: ProjectDetail[] = [
  {
    title: "Pixel Man 1",
    image: pixelman,
    description: `This is a simple
    2D platformer video game with various enemies and obstacles to avoid as the 
    user traverses through multiple levels.`,
    techstack: "Unity, C#",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/Pixel-Man-1",
  },
  {
    title: "Fitness Finder",
    image: fitnessFinder,
    description: `
    A web application that helps users find fitness centers near them. Users can search for fitness centers based on their location, preferences, and fitness goals. 
    The app provides detailed information about each fitness center, including facilities, classes, trainers, and user reviews.
    `,
    techstack: "Angular, TypeScript, Express.js, Node.js, MongoDB, Google Firebase",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/Fitness-Center-App",
  },
  {
    title: "Arduino Boards",
    image: projectImage5,
    description: `Introductory level Electrical Engineering and circuitry utilizing C++, Tinkercard, Arduino, and physical breadboards to get the experience of coding with hardware.`,
    techstack: "Arduino, C++, Tinkercad",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/Arduino-Boards",
  },
];
export const archives: ProjectDetail[] = [
  {
    title: "PhotoShare",
    image: photoshare,
    description: `Social media platform project, using MySQL, Flask, and HTML. Built for users to upload photos to albums 
    while allowing commenting, liking, and viewing of other users photos with various ways to filter viewing of photos.`,
    techstack: "HTML, Python, Flask, MySQL",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/Photoshare",
  },
  {
    title: "VitalFix: Vitamin App",
    image: vitalfixCover,
    description: `Mobile application built for viewing vitamins available given a set of user input of symptoms
     or issues to help with health issues and shows popular vitamins and news in the medical field.`,
    techstack: "Android Studio, Java, Google Firebase, SQLite",
    previewLink: "https://google.com",
    githubLink: "https://github.com/CS501Fall2022/Vitamin_App",
  },
  {
    title: "Stock Visualizer",
    image: alpha,
    description: `React-Flask web application that takes user-input stock names and displays the current stock prices using the 
    Alpha Vantage API.`,
    techstack: "React.js, Python, Flask, JavaScript, Alpha Vantage API",
    previewLink: "https://google.com",
    githubLink: "https://github.com/PJ-Samuels/Stock-Visualizer",
  },
]

// Enter your Contact Details here
export const contactDetails = {
  email: "osamuels290@gmail.com osamuels@bu.edu",
  phone: "+1-301-237-1240",
};
