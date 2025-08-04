
import { btechFirstYearData } from './btech-first-year-data';

const timetableData = {
  "B.Tech 1st Year": btechFirstYearData,
  "Others": {
    "Computer Science and Engineering": {
        "m.tech": {
            "cse": {
                "1": {
                    "courses": [
                        { "id": "NCSC501", "code": "NCSC501", "name": "Advanced Data Structures & Algorithms", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC502", "code": "NCSC502", "name": "Computing Techniques and Mathematical Tools", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC503", "code": "NCSC503", "name": "Advanced Computer Networks", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSD525", "code": "NCSD525", "name": "Mobile and Wireless Network Security", "credits": "3-0-0", "category": "Theory" },
                        { "id": "NCSD505", "code": "NCSD505", "name": "Image and Video Processing", "credits": "3-0-0", "category": "Theory" },
                        { "id": "NCSC504", "code": "NCSC504", "name": "Computing Techniques and Mathematical Tools Lab", "credits": "0-0-3", "category": "Lab" },
                        { "id": "NCSC505", "code": "NCSC505", "name": "Advanced Data Structures & Algorithms Lab", "credits": "0-0-3", "category": "Lab" },
                        { "id": "NCSC506", "code": "NCSC506", "name": "Advanced Computer Network Lab", "credits": "0-0-3", "category": "Lab" }
                    ],
                    "schedule": {
                        "Monday":    [ { "time": "09:00", "courseId": "NCSC504" }, { "time": "10:00", "courseId": "NCSC504" }, { "time": "11:00", "courseId": "NCSC504" }, { "time": "14:00", "courseId": "NCSC501" }, { "time": "15:00", "courseId": "NCSC502" }, { "time": "16:00", "courseId": "NCSC503" }, { "time": "17:00", "courseId": "NCSD525" }],
                        "Tuesday":   [ { "time": "14:00", "courseId": "NCSC502" }, { "time": "15:00", "courseId": "NCSC503" }, { "time": "16:00", "courseId": "NCSC501" }, { "time": "17:00", "courseId": "NCSD525" } ],
                        "Wednesday": [ { "time": "14:00", "courseId": "NCSC503" }, { "time": "15:00", "courseId": "NCSC501" }, { "time": "16:00", "courseId": "NCSD505" }, { "time": "17:00", "courseId": "NCSD525" } ],
                        "Thursday":  [ { "time": "09:00", "courseId": "NCSC505" }, { "time": "10:00", "courseId": "NCSC505" }, { "time": "11:00", "courseId": "NCSC505" }, { "time": "15:00", "courseId": "NCSC501" }, { "time": "16:00", "courseId": "NCSC502" }, { "time": "17:00", "courseId": "NCSD505" } ],
                        "Friday":    [ { "time": "09:00", "courseId": "NCSC506" }, { "time": "10:00", "courseId": "NCSC506" }, { "time": "11:00", "courseId": "NCSC506" }, { "time": "15:00", "courseId": "NCSC502" }, { "time": "16:00", "courseId": "NCSC503" }, { "time": "17:00", "courseId": "NCSD505" } ]
                    }
                }
            },
            "eai": {
                "1": {
                    "courses": [
                        { "id": "NCSC501", "code": "NCSC501", "name": "Advanced Data Structures & Algorithms", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC502", "code": "NCSC502", "name": "Computing Techniques and Mathematical Tools", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC513", "code": "NCSC513", "name": "Artificial Intelligence", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSD518", "code": "NCSD518", "name": "Data Mining", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G8" },
                        { "id": "NCSD519", "code": "NCSD519", "name": "Machine Learning", "credits": "3-0-0", "category": "Theory", "venue": "CSE CR2" },
                        { "id": "NCSC504", "code": "NCSC504", "name": "Computing Techniques and Mathematical Tools Lab", "credits": "0-0-3", "category": "Lab" },
                        { "id": "NCSC505", "code": "NCSC505", "name": "Advanced Data Structures & Algorithms Lab", "credits": "0-0-3", "category": "Lab" },
                        { "id": "NCSC514", "code": "NCSC514", "name": "Artificial Intelligence Lab", "credits": "0-0-3", "category": "Lab" }
                    ],
                    "schedule": {
                        "Monday":    [ { "time": "08:00", "courseId": "NCSD519" }, { "time": "09:00", "courseId": "NCSC504" }, { "time": "10:00", "courseId": "NCSC504" }, { "time": "11:00", "courseId": "NCSC504" }, { "time": "14:00", "courseId": "NCSC501" }, { "time": "16:00", "courseId": "NCSC513" }, { "time": "17:00", "courseId": "NCSD518" }, { "time": "18:00", "courseId": "NCSC502" } ],
                        "Tuesday":   [ { "time": "11:00", "courseId": "NCSD519" }, { "time": "14:00", "courseId": "NCSC502" }, { "time": "15:00", "courseId": "NCSC513" }, { "time": "16:00", "courseId": "NCSC501" }, { "time": "17:00", "courseId": "NCSD518" } ],
                        "Wednesday": [ { "time": "11:00", "courseId": "NCSD519" }, { "time": "14:00", "courseId": "NCSC513" }, { "time": "15:00", "courseId": "NCSC501" }, { "time": "17:00", "courseId": "NCSD518" } ],
                        "Thursday":  [ { "time": "09:00", "courseId": "NCSC505" }, { "time": "10:00", "courseId": "NCSC505" }, { "time": "11:00", "courseId": "NCSC505" }, { "time": "15:00", "courseId": "NCSC501" }, { "time": "16:00", "courseId": "NCSC502" } ],
                        "Friday":    [ { "time": "09:00", "courseId": "NCSC514" }, { "time": "10:00", "courseId": "NCSC514" }, { "time": "11:00", "courseId": "NCSC514" }, { "time": "15:00", "courseId": "NCSC502" }, { "time": "16:00", "courseId": "NCSC513" } ]
                    }
                }
            }
        },
        "b.tech": {
            "cse": {
                "1": {
                     "courses": [
                        { "id": "NCSC101", "code": "NCSC101", "name": "Introduction to Unix and Software Tools", "credits": "3-0-0", "category": "Theory" },
                        { "id": "NCSC102", "code": "NCSC102", "name": "Introduction to Unix and Software Tools Lab", "credits": "0-0-2", "category": "Lab" },
                        { "id": "NMCE101", "code": "NMCE101", "name": "Statistical Methods", "credits": "3-0-0", "category": "Theory" }
                    ],
                    "schedule": {
                        "Monday":    [ { "time": "12:00", "courseId": "NCSC101" } ],
                        "Tuesday":   [ { "time": "12:00", "courseId": "NCSC101" } ],
                        "Wednesday": [ { "time": "12:00", "courseId": "NCSC101" }, { "time": "15:00", "courseId": "NMCE101" } ],
                        "Thursday":  [ { "time": "08:00", "courseId": "NCSC102" }, { "time": "09:00", "courseId": "NCSC102" }, { "time": "14:00", "courseId": "NMCE101" } ],
                        "Friday":    [ { "time": "14:00", "courseId": "NMCE101" } ]
                    }
                },
                "3": {
                    "courses": [
                        { "id": "NCSC201", "code": "NCSC201", "name": "Discrete Mathematics", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC202", "code": "NCSC202", "name": "Computer Organization and Architecture", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC203", "code": "NCSC203", "name": "Algorithm Design and Analysis", "credits": "3-1-0", "category": "Theory" },
                        { "id": "NCSC204", "code": "NCSC204", "name": "Computer Organization and Architecture Laboratory", "credits": "0-0-2", "category": "Lab" },
                        { "id": "NCSC205", "code": "NCSC205", "name": "Algorithm Design and Analysis Laboratory", "credits": "0-0-2", "category": "Lab" },
                        { "id": "NCSE201", "code": "NCSE201", "name": "Computer Programming with C++", "credits": "3-0-0", "category": "Theory" },
                        { "id": "NMSA201", "code": "NMSA201", "name": "Microeconomics: Theory and Practice", "credits": "3-0-0", "category": "Theory" }
                    ],
                    "schedule": {
                        "Monday":    [ { "time": "09:00", "courseId": "NCSC202" }, { "time": "10:00", "courseId": "NCSC201" }, { "time": "11:00", "courseId": "NCSC203" }, { "time": "12:00", "courseId": "NCSE201" }, { "time": "16:00", "courseId": "NCSC204" }, { "time": "17:00", "courseId": "NCSC204" } ],
                        "Tuesday":   [ { "time": "09:00", "courseId": "NCSC203" }, { "time": "10:00", "courseId": "NCSC201" }, { "time": "11:00", "courseId": "NCSC202" }, { "time": "12:00", "courseId": "NCSE201" }, { "time": "16:00", "courseId": "NCSC204" }, { "time": "17:00", "courseId": "NCSC204" } ],
                        "Wednesday": [ { "time": "09:00", "courseId": "NMSA201" }, { "time": "10:00", "courseId": "NCSC202" }, { "time": "11:00", "courseId": "NCSC201" }, { "time": "12:00", "courseId": "NCSE201" } ],
                        "Thursday":  [ { "time": "08:00", "courseId": "NMSA201" }, { "time": "09:00", "courseId": "NCSC202" }, { "time": "10:00", "courseId": "NCSC203" }, { "time": "16:00", "courseId": "NCSC205" }, { "time": "17:00", "courseId": "NCSC205" } ],
                        "Friday":    [ { "time": "08:00", "courseId": "NMSA201" }, { "time": "09:00", "courseId": "NCSC203" }, { "time": "10:00", "courseId": "NCSC201" }, { "time": "16:00", "courseId": "NCSC204" }, { "time": "17:00", "courseId": "NCSC204" } ]
                    }
                }
            }
        },
        "jrf": {
            "cse": {
                "1": {
                    "courses": [
                        { "id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory" }
                    ],
                    "schedule": {
                        "Monday":    [ { "time": "08:00", "courseId": "NHSI500" } ],
                        "Tuesday":   [ { "time": "08:00", "courseId": "NHSI500" } ],
                        "Wednesday": [ { "time": "08:00", "courseId": "NHSI500" } ],
                        "Thursday":  [],
                        "Friday":    []
                    }
                }
            }
        }
    },
    "Applied Geology": {
        "int.m.tech": {
            "agl": {
                "1": {
                    "courses": [
                        {"id": "NPEE101", "code": "NPEE101", "name": "Introduction to Petroleum Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC101", "code": "NGLC101", "name": "Earth System and Processes", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC102", "code": "NGLC102", "name": "Earth System and Processes Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "15:00", "courseId": "NGLC101"}],
                        "Tuesday": [{"time": "15:00", "courseId": "NGLC101"}],
                        "Wednesday": [{"time": "15:00", "courseId": "NGLC101"}, {"time": "16:00", "courseId": "NPEE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NGLC102"}, {"time": "09:00", "courseId": "NGLC102"}, {"time": "15:00", "courseId": "NPEE101"}],
                        "Friday": [{"time": "15:00", "courseId": "NPEE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NGPE201", "code": "NGPE201", "name": "Introduction to Near Surface Geophysics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESA201", "code": "NESA201", "name": "Environmental Policy and Legislation", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC201", "code": "NGLC201", "name": "Crystallography and Optical Mineralogy", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC202", "code": "NGLC202", "name": "Fundamentals of Mineralogy", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC203", "code": "NGLC203", "name": "Sedimentology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC204", "code": "NGLC204", "name": "Crystallography and Mineralogy Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLC205", "code": "NGLC205", "name": "Sedimentology Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGLC202"}, {"time": "10:00", "courseId": "NGLC201"}, {"time": "11:00", "courseId": "NGLC203"}, {"time": "12:00", "courseId": "NGPE201"}, {"time": "16:00", "courseId": "NGLC204"}, {"time": "17:00", "courseId": "NGLC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NGLC203"}, {"time": "10:00", "courseId": "NGLC201"}, {"time": "11:00", "courseId": "NGLC202"}, {"time": "12:00", "courseId": "NGPE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NESA201"}, {"time": "10:00", "courseId": "NGLC202"}, {"time": "11:00", "courseId": "NGLC201"}, {"time": "12:00", "courseId": "NGPE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NESA201"}, {"time": "09:00", "courseId": "NGLC202"}, {"time": "10:00", "courseId": "NGLC203"}, {"time": "16:00", "courseId": "NGLC205"}, {"time": "17:00", "courseId": "NGLC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NESA201"}, {"time": "09:00", "courseId": "NGLC203"}, {"time": "10:00", "courseId": "NGLC201"}]
                    }
                }
            }
        },
        "m.sc.tech": {
            "agl": {
                "1": {
                    "courses": [
                        {"id": "NGLC501", "code": "NGLC501", "name": "Mineralogy", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC502", "code": "NGLC502", "name": "Applied Geochemistry", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC514", "code": "NGPC514", "name": "Solid Earth Geophysics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC503", "code": "NGLC503", "name": "Methods of Structural Geology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC504", "code": "NGLC504", "name": "Applied Sedimentology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC505", "code": "NGLC505", "name": "Mineralogy and Geochemistry Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLC506", "code": "NGLC506", "name": "Methods of Structural Geology Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLC507", "code": "NGLC507", "name": "Sedimentology Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGLC501"}, {"time": "15:00", "courseId": "NGLC502"}, {"time": "16:00", "courseId": "NGLC505"}, {"time": "17:00", "courseId": "NGLC505"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NGLC504"}, {"time": "11:00", "courseId": "NGLC501"}, {"time": "15:00", "courseId": "NGLC503"}, {"time": "16:00", "courseId": "NGPC514"}, {"time": "17:00", "courseId": "NGLC502"}],
                        "Wednesday": [{"time": "10:00", "courseId": "NGLC501"}, {"time": "16:00", "courseId": "NGLC503"}, {"time": "17:00", "courseId": "NGPC514"}],
                        "Thursday": [{"time": "09:00", "courseId": "NGLC501"}, {"time": "10:00", "courseId": "NGLC504"}, {"time": "14:00", "courseId": "NGPC514"}, {"time": "15:00", "courseId": "NGLC502"}, {"time": "16:00", "courseId": "NGLC507"}, {"time": "17:00", "courseId": "NGLC507"}],
                        "Friday": [{"time": "09:00", "courseId": "NGLC504"}, {"time": "11:00", "courseId": "NGLC506"}, {"time": "12:00", "courseId": "NGLC506"}, {"time": "14:00", "courseId": "NGLC503"}, {"time": "16:00", "courseId": "NGPC514"}, {"time": "17:00", "courseId": "NGLC502"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NGLC509", "code": "NGLC509", "name": "Engineering Geology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC510", "code": "NGLC510", "name": "Hydrogeology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC513", "code": "NGPC513", "name": "Geophysical Methods", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC511", "code": "NGLC511", "name": "Atmosphere, Ocean and Climate Dynamics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC514", "code": "NGLC514", "name": "Micropaleontology and Vertebrate Palaeontology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLC530", "code": "NGLC530", "name": "Engineering Geology Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLC531", "code": "NGLC531", "name": "Hydrogeology Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLC532", "code": "NGLC532", "name": "Micropaleontology and Vertebrate Palaeontology Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGPC513"}, {"time": "11:00", "courseId": "NGLC511"}, {"time": "16:00", "courseId": "NGLC530"}, {"time": "17:00", "courseId": "NGLC530"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NGLC510"}, {"time": "10:00", "courseId": "NGLC509"}, {"time": "11:00", "courseId": "NGLC511"}, {"time": "16:00", "courseId": "NGLC514"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NGLC509"}, {"time": "10:00", "courseId": "NGLC510"}, {"time": "11:00", "courseId": "NGLC511"}, {"time": "15:00", "courseId": "NGPC513"}, {"time": "17:00", "courseId": "NGLC514"}],
                        "Thursday": [{"time": "09:00", "courseId": "NGLC510"}, {"time": "10:00", "courseId": "NGLC509"}, {"time": "12:00", "courseId": "NGPC513"}, {"time": "15:00", "courseId": "NGLC510"}, {"time": "16:00", "courseId": "NGLC531"}, {"time": "17:00", "courseId": "NGLC531"}],
                        "Friday": [{"time": "09:00", "courseId": "NGLC532"}, {"time": "10:00", "courseId": "NGLC532"}, {"time": "15:00", "courseId": "NGPC513"}, {"time": "16:00", "courseId": "NGLC514"}]
                    }
                }
            }
        },
        "jrf": {
            "agl": {
                "1": {
                    "courses": [
                        {"id": "NGLC596", "code": "NGLC596", "name": "Research Methodology", "credits": "3-0-0", "category": "Theory", "venue": "AGL Library"},
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLD501", "code": "NGLD501", "name": "Coalbed Methane, Shale Gas and Gas Hydrate Exploration", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLD505", "code": "NGLD505", "name": "Environmental Geology", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}, {"time": "12:00", "courseId": "NGLD501"}, {"time": "17:00", "courseId": "NGLC596"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}, {"time": "12:00", "courseId": "NGLD501"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}, {"time": "15:00", "courseId": "NGLD505"}],
                        "Thursday": [{"time": "11:00", "courseId": "NGLD501"}, {"time": "14:00", "courseId": "NGLD505"}, {"time": "17:00", "courseId": "NGLC596"}, {"time": "18:00", "courseId": "NGLC596"}],
                        "Friday": [{"time": "14:00", "courseId": "NGLD505"}]
                    }
                }
            }
        }
    },
    "Applied Geophysics": {
        "int.m.tech": {
            "agp": {
                "1": {
                    "courses": [
                        {"id": "NGPC101", "code": "NGPC101", "name": "Geoelectromagnetism", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC102", "code": "NGPC102", "name": "Geoelectromagnetism Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NPEE101", "code": "NPEE101", "name": "Introduction to Petroleum Engineering", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "15:00", "courseId": "NGPC101"}],
                        "Tuesday": [{"time": "15:00", "courseId": "NGPC101"}],
                        "Wednesday": [{"time": "15:00", "courseId": "NGPC101"}, {"time": "16:00", "courseId": "NPEE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NGPC102"}, {"time": "09:00", "courseId": "NGPC102"}, {"time": "15:00", "courseId": "NPEE101"}],
                        "Friday": [{"time": "15:00", "courseId": "NPEE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NGPA201", "code": "NGPA201", "name": "Mining Geophysics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGLE201", "code": "NGLE201", "name": "Geology for Engineering and Sciences", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC201", "code": "NGPC201", "name": "Introduction to Rock Physics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC202", "code": "NGPC202", "name": "Introduction to Seismology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC203", "code": "NGPC203", "name": "Introduction to Petroleum Geophysics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC204", "code": "NGPC204", "name": "Lab on Rock Physics", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGPC205", "code": "NGPC205", "name": "Lab on Introduction to Seismology", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGPC202"}, {"time": "10:00", "courseId": "NGPC201"}, {"time": "11:00", "courseId": "NGPC203"}, {"time": "12:00", "courseId": "NGLE201"}, {"time": "16:00", "courseId": "NGPC204"}, {"time": "17:00", "courseId": "NGPC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NGPC203"}, {"time": "10:00", "courseId": "NGPC201"}, {"time": "11:00", "courseId": "NGPC202"}, {"time": "12:00", "courseId": "NGLE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NGPA201"}, {"time": "10:00", "courseId": "NGPC202"}, {"time": "11:00", "courseId": "NGPC201"}, {"time": "12:00", "courseId": "NGLE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NGPA201"}, {"time": "09:00", "courseId": "NGPC202"}, {"time": "10:00", "courseId": "NGPC203"}, {"time": "16:00", "courseId": "NGPC205"}, {"time": "17:00", "courseId": "NGPC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NGPA201"}, {"time": "09:00", "courseId": "NGPC203"}, {"time": "10:00", "courseId": "NGPC201"}]
                    }
                }
            }
        },
        "m.sc.tech": {
            "agp": {
                "1": {
                    "courses": [
                        {"id": "NGPC513", "code": "NGPC513", "name": "Geophysical Methods", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC516", "code": "NGPC516", "name": "Mathematical Functional Analysis", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC514", "code": "NGPC514", "name": "Solid Earth Geophysics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC515", "code": "NGPC515", "name": "Remote Sensing Principles", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGLC202.", "code": "NGLC202", "name": "Physical and Structural Geology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC517", "code": "NGPC517", "name": "Remote Sensing Principles Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGPC518", "code": "NGPC518", "name": "Mathematical Functional Analysis Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGPC519", "code": "NGPC519", "name": "Geophysical Methods Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGPC513"}, {"time": "11:00", "courseId": "NGPC517"}, {"time": "12:00", "courseId": "NGPC517"}, {"time": "15:00", "courseId": "NGPC516"}, {"time": "16:00", "courseId": "NGPC515"}],
                        "Tuesday": [{"time": "10:00", "courseId": "NGLC202."}, {"time": "16:00", "courseId": "NGPC514"}, {"time": "17:00", "courseId": "NGPC516"}],
                        "Wednesday": [{"time": "10:00", "courseId": "NGPC519"}, {"time": "11:00", "courseId": "NGPC519"}, {"time": "15:00", "courseId": "NGPC513"}, {"time": "16:00", "courseId": "NGPC515"}, {"time": "17:00", "courseId": "NGPC514"}],
                        "Thursday": [{"time": "09:00", "courseId": "NGPC518"}, {"time": "10:00", "courseId": "NGPC518"}, {"time": "11:00", "courseId": "NGLC202."}, {"time": "12:00", "courseId": "NGPC513"}, {"time": "14:00", "courseId": "NGPC514"}, {"time": "15:00", "courseId": "NGPC516"}, {"time": "16:00", "courseId": "NGPC515"}],
                        "Friday": [{"time": "10:00", "courseId": "NGLC202."}, {"time": "14:00", "courseId": "NGPC515"}, {"time": "15:00", "courseId": "NGPC513"}, {"time": "16:00", "courseId": "NGPC514"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NGPC531", "code": "NGPC531", "name": "Magnetic Method", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC532", "code": "NGPC532", "name": "Geothermics and Geodynamics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC528", "code": "NGPC528", "name": "Geophysical Inversion", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC529", "code": "NGPC529", "name": "Seismic Data Processing and Interpretation", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC530", "code": "NGPC530", "name": "Well logging", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC533", "code": "NGPC533", "name": "Geophysical Inversion Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGPC534", "code": "NGPC534", "name": "Seismic Data Processing and Interpretation Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGPC535", "code": "NGPC535", "name": "Well logging Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGPC528"}, {"time": "10:00", "courseId": "NGPC529"}, {"time": "11:00", "courseId": "NGPC531"}, {"time": "12:00", "courseId": "NGPC532"}, {"time": "15:00", "courseId": "NGPC530"}, {"time": "16:00", "courseId": "NGPC534"}, {"time": "17:00", "courseId": "NGPC534"}],
                        "Tuesday": [{"time": "11:00", "courseId": "NGPC531"}, {"time": "12:00", "courseId": "NGPC532"}, {"time": "15:00", "courseId": "NGPC530"}, {"time": "16:00", "courseId": "NGPC535"}, {"time": "17:00", "courseId": "NGPC535"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NGPC529"}, {"time": "10:00", "courseId": "NGPC528"}, {"time": "11:00", "courseId": "NGPC531"}, {"time": "12:00", "courseId": "NGPC532"}, {"time": "15:00", "courseId": "NGPC530"}],
                        "Thursday": [{"time": "09:00", "courseId": "NGPC528"}, {"time": "10:00", "courseId": "NGPC529"}, {"time": "11:00", "courseId": "NGPC532"}, {"time": "12:00", "courseId": "NGPC531"}, {"time": "16:00", "courseId": "NGPC533"}, {"time": "17:00", "courseId": "NGPC533"}],
                        "Friday": []
                    }
                }
            }
        },
        "m.tech": {
            "eqse": {
                "1": {
                    "courses": [
                        {"id": "NGPC501", "code": "NGPC501", "name": "Seismology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC502", "code": "NGPC502", "name": "Geotechnical Modelling", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPC503", "code": "NGPC503", "name": "Computational Seismology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NGPD506", "code": "NGPD506", "name": "Hydrology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPD503", "code": "NGPD503", "name": "Image Processing and Geographic Information System", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NGPC504", "code": "NGPC504", "name": "Geotechnical Modelling Practical", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NGPC505", "code": "NGPC505", "name": "Seismology Practical", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NGPC506", "code": "NGPC506", "name": "Computational Seismology Practical", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NGPC504"}, {"time": "10:00", "courseId": "NGPC504"}, {"time": "11:00", "courseId": "NGPC504"}, {"time": "14:00", "courseId": "NGPC501"}, {"time": "15:00", "courseId": "NGPC502"}, {"time": "16:00", "courseId": "NGPC503"}, {"time": "17:00", "courseId": "NGPD506"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NGPC502"}, {"time": "15:00", "courseId": "NGPC503"}, {"time": "16:00", "courseId": "NGPC501"}, {"time": "17:00", "courseId": "NGPD506"}],
                        "Wednesday": [{"time": "12:00", "courseId": "NGPD503"}, {"time": "14:00", "courseId": "NGPC503"}, {"time": "15:00", "courseId": "NGPC501"}, {"time": "17:00", "courseId": "NGPD506"}],
                        "Thursday": [{"time": "09:00", "courseId": "NGPC505"}, {"time": "10:00", "courseId": "NGPC505"}, {"time": "11:00", "courseId": "NGPC505"}, {"time": "12:00", "courseId": "NGPD503"}, {"time": "15:00", "courseId": "NGPC501"}, {"time": "16:00", "courseId": "NGPC502"}],
                        "Friday": [{"time": "09:00", "courseId": "NGPC506"}, {"time": "10:00", "courseId": "NGPC506"}, {"time": "11:00", "courseId": "NGPC506"}, {"time": "12:00", "courseId": "NGPD503"}, {"time": "15:00", "courseId": "NGPC502"}, {"time": "16:00", "courseId": "NGPC503"}]
                    }
                }
            }
        },
        "jrf": {
            "agp": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Chemical Engineering": {
        "b.tech": {
            "ce": {
                "1": {
                    "courses": [
                        {"id": "NFME101", "code": "NFME101", "name": "Introduction to Materials Science & Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCHC101", "code": "NCHC101", "name": "Introduction to Chemical Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCHC102", "code": "NCHC102", "name": "Unit Operations Lab", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NCHC101"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NCHC101"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NCHC101"}, {"time": "15:00", "courseId": "NFME101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NCHC102"}, {"time": "09:00", "courseId": "NCHC102"}, {"time": "14:00", "courseId": "NFME101"}],
                        "Friday": [{"time": "14:00", "courseId": "NFME101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NCHA201", "code": "NCHA201", "name": "Mechanical Operations", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCHC201", "code": "NCHC201", "name": "Fluid Mechanics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCHC202", "code": "NCHC202", "name": "Heat Transfer", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCHC203", "code": "NCHC203", "name": "Introduction to Engineering Thermodynamics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCHC204", "code": "NCHC204", "name": "Fluid and Particle Mechanics Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NCHC205", "code": "NCHC205", "name": "Heat Transfer Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NCHE201", "code": "NCHE201", "name": "Chemical Process Technology", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCHC202"}, {"time": "10:00", "courseId": "NCHC201"}, {"time": "11:00", "courseId": "NCHC203"}, {"time": "12:00", "courseId": "NCHE201"}, {"time": "16:00", "courseId": "NCHC204"}, {"time": "17:00", "courseId": "NCHC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NCHC203"}, {"time": "10:00", "courseId": "NCHC201"}, {"time": "11:00", "courseId": "NCHC202"}, {"time": "12:00", "courseId": "NCHE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NCHA201"}, {"time": "10:00", "courseId": "NCHC202"}, {"time": "11:00", "courseId": "NCHC201"}, {"time": "12:00", "courseId": "NCHE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NCHA201"}, {"time": "09:00", "courseId": "NCHC202"}, {"time": "10:00", "courseId": "NCHC203"}, {"time": "16:00", "courseId": "NCHC205"}, {"time": "17:00", "courseId": "NCHC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NCHA201"}, {"time": "09:00", "courseId": "NCHC203"}, {"time": "10:00", "courseId": "NCHC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "ce": {
                "1": {
                    "courses": [
                        {"id": "NCHC501", "code": "NCHC501", "name": "Advanced Transport Phenomena", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCHC502", "code": "NCHC502", "name": "Advanced Chemical Engineering Thermodynamics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCHC503", "code": "NCHC503", "name": "Computational Techniques in Chemical Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCHD502", "code": "NCHD502", "name": "Nanotechnology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCHD511", "code": "NCHD511", "name": "Electrochemical Energy Science and Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCHD510", "code": "NCHD510", "name": "Introduction to Granular Mechanics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCHC504", "code": "NCHC504", "name": "Computational Techniques Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCHC505", "code": "NCHC505", "name": "Advanced Process Simulation Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCHC506", "code": "NCHC506", "name": "Instrumental Methods of Analysis", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCHC504"}, {"time": "10:00", "courseId": "NCHC504"}, {"time": "11:00", "courseId": "NCHC504"}, {"time": "14:00", "courseId": "NCHC501"}, {"time": "15:00", "courseId": "NCHC502"}, {"time": "16:00", "courseId": "NCHC503"}, {"time": "17:00", "courseId": "NCHD502"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NCHC502"}, {"time": "15:00", "courseId": "NCHC503"}, {"time": "16:00", "courseId": "NCHC501"}, {"time": "17:00", "courseId": "NCHD502"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NCHC503"}, {"time": "15:00", "courseId": "NCHC501"}, {"time": "16:00", "courseId": "NCHD510"}, {"time": "17:00", "courseId": "NCHD502"}],
                        "Thursday": [{"time": "09:00", "courseId": "NCHC505"}, {"time": "10:00", "courseId": "NCHC505"}, {"time": "11:00", "courseId": "NCHC505"}, {"time": "15:00", "courseId": "NCHC501"}, {"time": "16:00", "courseId": "NCHC502"}, {"time": "17:00", "courseId": "NCHD511"}],
                        "Friday": [{"time": "09:00", "courseId": "NCHC506"}, {"time": "10:00", "courseId": "NCHC506"}, {"time": "11:00", "courseId": "NCHC506"}, {"time": "15:00", "courseId": "NCHC502"}, {"time": "16:00", "courseId": "NCHC503"}, {"time": "17:00", "courseId": "NCHD511"}]
                    }
                }
            }
        },
        "jrf": {
            "ce": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Civil Engineering": {
        "b.tech": {
            "civ": {
                "1": {
                    "courses": [
                        {"id": "NPHI101", "code": "NPHI101", "name": "Engineering Physics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G4"},
                        {"id": "NPHI102", "code": "NPHI102", "name": "Engineering Physics Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NCEC101", "code": "NCEC101", "name": "Building Materials and Building Construction", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCEC102", "code": "NCEC102", "name": "Material Testing Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMEE101", "code": "NMEE101", "name": "Mechanics for Engineers", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NCEC101"}, {"time": "10:00", "courseId": "NPHI101"}, {"time": "14:00", "courseId": "NCEC102"}, {"time": "15:00", "courseId": "NCEC102"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NCEC101"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NCEC101"}, {"time": "09:00", "courseId": "NMEE101"}, {"time": "10:00", "courseId": "NPHI101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMEE101"}, {"time": "10:00", "courseId": "NPHI101"}, {"time": "14:00", "courseId": "NPHI102"}, {"time": "15:00", "courseId": "NPHI102"}],
                        "Friday": [{"time": "08:00", "courseId": "NMEE101"}, {"time": "14:00", "courseId": "NPHI102"}, {"time": "15:00", "courseId": "NPHI102"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NCEC201", "code": "NCEC201", "name": "Geotechnical Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC202", "code": "NCEC202", "name": "Transportation Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC203", "code": "NCEC203", "name": "Environmental Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC204", "code": "NCEC204", "name": "Geotechnical Engineering Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NCEC205", "code": "NCEC205", "name": "Transportation Engineering Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NCEE201", "code": "NCEE201", "name": "Mechanics of Solids", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCEA201", "code": "NCEA201", "name": "Computational Methods in Civil Engineering", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCEC202"}, {"time": "10:00", "courseId": "NCEC201"}, {"time": "11:00", "courseId": "NCEC203"}, {"time": "12:00", "courseId": "NCEE201"}, {"time": "16:00", "courseId": "NCEC204"}, {"time": "17:00", "courseId": "NCEC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NCEC203"}, {"time": "10:00", "courseId": "NCEC201"}, {"time": "11:00", "courseId": "NCEC202"}, {"time": "12:00", "courseId": "NCEE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NCEA201"}, {"time": "10:00", "courseId": "NCEC202"}, {"time": "11:00", "courseId": "NCEC201"}, {"time": "12:00", "courseId": "NCEE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NCEA201"}, {"time": "09:00", "courseId": "NCEC202"}, {"time": "10:00", "courseId": "NCEC203"}, {"time": "16:00", "courseId": "NCEC205"}, {"time": "17:00", "courseId": "NCEC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NCEA201"}, {"time": "09:00", "courseId": "NCEC203"}, {"time": "10:00", "courseId": "NCEC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "se": {
                "1": {
                    "courses": [
                        {"id": "NCEC503", "code": "NCEC503", "name": "Numerical Methods in Civil Engg", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC513", "code": "NCEC513", "name": "Theory of Elasticity and Plasticity", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC514", "code": "NCEC514", "name": "Structural Dynamics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCED514", "code": "NCED514", "name": "Design of Tall Buildings", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCED502", "code": "NCED502", "name": "Theory of Plates and Shells", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCEC515", "code": "NCEC515", "name": "Structural Engineering Laboratory", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC543", "code": "NCEC543", "name": "Computational Laboratory in Structural Engineering - I", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC547", "code": "NCEC547", "name": "Term Project-I", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCEC515"}, {"time": "10:00", "courseId": "NCEC515"}, {"time": "11:00", "courseId": "NCEC515"}, {"time": "14:00", "courseId": "NCEC503"}, {"time": "15:00", "courseId": "NCEC513"}, {"time": "16:00", "courseId": "NCEC514"}, {"time": "17:00", "courseId": "NCED514"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NCEC513"}, {"time": "15:00", "courseId": "NCEC514"}, {"time": "16:00", "courseId": "NCEC503"}, {"time": "17:00", "courseId": "NCED514"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NCEC514"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCED502"}, {"time": "17:00", "courseId": "NCED514"}],
                        "Thursday": [{"time": "09:00", "courseId": "NCEC543"}, {"time": "10:00", "courseId": "NCEC543"}, {"time": "11:00", "courseId": "NCEC543"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCEC513"}, {"time": "17:00", "courseId": "NCED502"}],
                        "Friday": [{"time": "09:00", "courseId": "NCEC547"}, {"time": "10:00", "courseId": "NCEC547"}, {"time": "11:00", "courseId": "NCEC547"}, {"time": "15:00", "courseId": "NCEC513"}, {"time": "16:00", "courseId": "NCEC514"}, {"time": "17:00", "courseId": "NCED502"}]
                    }
                }
            },
            "gte": {
                "1": {
                    "courses": [
                        {"id": "NCEC503", "code": "NCEC503", "name": "Numerical Methods in Civil Engg", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC502", "code": "NCEC502", "name": "Mechanics of Geomaterials", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC538", "code": "NCEC538", "name": "Advanced Foundation Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCED506", "code": "NCED506", "name": "Slope and Retaining Structures", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCED521", "code": "NCED521", "name": "Unsaturated Soil Mechanics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCEC524", "code": "NCEC524", "name": "Experimental Geotechnics I: Laboratory Testing", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC541", "code": "NCEC541", "name": "Numerical Geotechnics-I", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC547", "code": "NCEC547", "name": "Term Project-I", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCEC524"}, {"time": "10:00", "courseId": "NCEC524"}, {"time": "11:00", "courseId": "NCEC524"}, {"time": "14:00", "courseId": "NCEC503"}, {"time": "15:00", "courseId": "NCEC502"}, {"time": "16:00", "courseId": "NCEC538"}, {"time": "17:00", "courseId": "NCED506"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NCEC502"}, {"time": "15:00", "courseId": "NCEC538"}, {"time": "16:00", "courseId": "NCEC503"}, {"time": "17:00", "courseId": "NCED506"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NCEC538"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCED521"}, {"time": "17:00", "courseId": "NCED506"}],
                        "Thursday": [{"time": "09:00", "courseId": "NCEC541"}, {"time": "10:00", "courseId": "NCEC541"}, {"time": "11:00", "courseId": "NCEC541"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCEC502"}, {"time": "17:00", "courseId": "NCED521"}],
                        "Friday": [{"time": "09:00", "courseId": "NCEC547"}, {"time": "10:00", "courseId": "NCEC547"}, {"time": "11:00", "courseId": "NCEC547"}, {"time": "15:00", "courseId": "NCEC502"}, {"time": "16:00", "courseId": "NCEC538"}, {"time": "17:00", "courseId": "NCED521"}]
                    }
                }
            },
            "cwr": {
                "1": {
                    "courses": [
                        {"id": "NCEC503", "code": "NCEC503", "name": "Numerical Methods in Civil Engg", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC520", "code": "NCEC520", "name": "River Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC508", "code": "NCEC508", "name": "Engineering Hydrology and Hydraulics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C10"},
                        {"id": "NCED515", "code": "NCED515", "name": "Hydrological Measurements and Stochastic Analysis", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCED504", "code": "NCED504", "name": "Computational Fluid Dynamics in Civil Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCEC521", "code": "NCEC521", "name": "Water Resource Engineering Laboratory-I", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC545", "code": "NCEC545", "name": "Computational Laboratory In Hydraulics", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC547", "code": "NCEC547", "name": "Term Project-I", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCEC545"}, {"time": "10:00", "courseId": "NCEC545"}, {"time": "11:00", "courseId": "NCEC545"}, {"time": "14:00", "courseId": "NCEC503"}, {"time": "15:00", "courseId": "NCEC520"}, {"time": "16:00", "courseId": "NCEC508"}, {"time": "17:00", "courseId": "NCED515"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NCEC520"}, {"time": "15:00", "courseId": "NCEC508"}, {"time": "16:00", "courseId": "NCEC503"}, {"time": "17:00", "courseId": "NCED515"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NCEC508"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCED504"}, {"time": "17:00", "courseId": "NCED515"}],
                        "Thursday": [{"time": "09:00", "courseId": "NCEC521"}, {"time": "10:00", "courseId": "NCEC521"}, {"time": "11:00", "courseId": "NCEC521"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCEC520"}, {"time": "17:00", "courseId": "NCED504"}],
                        "Friday": [{"time": "09:00", "courseId": "NCEC547"}, {"time": "10:00", "courseId": "NCEC547"}, {"time": "11:00", "courseId": "NCEC547"}, {"time": "15:00", "courseId": "NCEC520"}, {"time": "16:00", "courseId": "NCEC508"}, {"time": "17:00", "courseId": "NCED504"}]
                    }
                }
            },
            "twr": {
                "1": {
                    "courses": [
                        {"id": "NCEC503", "code": "NCEC503", "name": "Numerical Methods in Civil Engg", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC516", "code": "NCEC516", "name": "Transportation Statistics and Microsimulation", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCEC517", "code": "NCEC517", "name": "Traffic Engineering and Design", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NCED519", "code": "NCED519", "name": "Urban Transportation Planning and Policy", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NCEC518", "code": "NCEC518", "name": "Advanced Pavement Material Laboratory", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC519", "code": "NCEC519", "name": "Transportation Planning Laboratory", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NCEC547", "code": "NCEC547", "name": "Term Project-I", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NCEC518"}, {"time": "10:00", "courseId": "NCEC518"}, {"time": "11:00", "courseId": "NCEC518"}, {"time": "14:00", "courseId": "NCEC503"}, {"time": "15:00", "courseId": "NCEC516"}, {"time": "16:00", "courseId": "NCEC517"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NCEC516"}, {"time": "15:00", "courseId": "NCEC517"}, {"time": "16:00", "courseId": "NCEC503"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NCEC517"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCED519"}],
                        "Thursday": [{"time": "09:00", "courseId": "NCEC519"}, {"time": "10:00", "courseId": "NCEC519"}, {"time": "11:00", "courseId": "NCEC519"}, {"time": "15:00", "courseId": "NCEC503"}, {"time": "16:00", "courseId": "NCEC516"}, {"time": "17:00", "courseId": "NCED519"}],
                        "Friday": [{"time": "09:00", "courseId": "NCEC547"}, {"time": "10:00", "courseId": "NCEC547"}, {"time": "11:00", "courseId": "NCEC547"}, {"time": "15:00", "courseId": "NCEC516"}, {"time": "16:00", "courseId": "NCEC517"}, {"time": "17:00", "courseId": "NCED519"}]
                    }
                }
            }
        },
        "jrf": {
            "civ": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Electrical Engineering": {
        "b.tech": {
            "ee": {
                "1": {
                    "courses": [
                        {"id": "NEEC101", "code": "NEEC101", "name": "Basics of Electrical Engineering - I", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G1"},
                        {"id": "NEEC102", "code": "NEEC102", "name": "Basics of Electrical Engineering - I Lab", "credits": "0-0-2", "category": "Practical", "venue": "Lab"},
                        {"id": "NPHI101", "code": "NPHI101", "name": "Engineering Physics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G4"},
                        {"id": "NPHI102", "code": "NPHI102", "name": "Engineering Physics Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NECE101", "code": "NECE101", "name": "Basics of Electronics Engineering", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NEEC101"}, {"time": "09:00", "courseId": "NPHI101"}, {"time": "14:00", "courseId": "NEEC102"}, {"time": "15:00", "courseId": "NEEC102"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NEEC101"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NEEC101"}, {"time": "09:00", "courseId": "NECE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NECE101"}, {"time": "09:00", "courseId": "NPHI101"}, {"time": "14:00", "courseId": "NPHI102"}, {"time": "15:00", "courseId": "NPHI102"}],
                        "Friday": [{"time": "08:00", "courseId": "NECE101"}, {"time": "11:00", "courseId": "NPHI101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NEEC201", "code": "NEEC201", "name": "Signals, Systems and Networks", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G9"},
                        {"id": "NEEC202", "code": "NEEC202", "name": "Analog and Digital Electronics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G9"},
                        {"id": "NEEC203", "code": "NEEC203", "name": "Electromagnetic Theory and Applications", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G9"},
                        {"id": "NEEC204", "code": "NEEC204", "name": "Networks Laboratory", "credits": "0-0-2", "category": "Practical", "venue": "Lab"},
                        {"id": "NEEC205", "code": "NEEC205", "name": "Analog and Digital Electronics Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NEEE201", "code": "NEEE201", "name": "Utilization of Electrical Energy", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NEEA201", "code": "NEEA201", "name": "Numerical Simulation in Electrical Engineering", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NEEC202"}, {"time": "10:00", "courseId": "NEEC201"}, {"time": "11:00", "courseId": "NEEC203"}, {"time": "12:00", "courseId": "NEEE201"}, {"time": "16:00", "courseId": "NEEC204"}, {"time": "17:00", "courseId": "NEEC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NEEC203"}, {"time": "10:00", "courseId": "NEEC201"}, {"time": "11:00", "courseId": "NEEC202"}, {"time": "12:00", "courseId": "NEEE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NEEA201"}, {"time": "10:00", "courseId": "NEEC202"}, {"time": "11:00", "courseId": "NEEC201"}, {"time": "12:00", "courseId": "NEEE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NEEA201"}, {"time": "09:00", "courseId": "NEEC202"}, {"time": "10:00", "courseId": "NEEC203"}, {"time": "16:00", "courseId": "NEEC205"}, {"time": "17:00", "courseId": "NEEC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NEEA201"}, {"time": "09:00", "courseId": "NEEC203"}, {"time": "10:00", "courseId": "NEEC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "pse": {
                "1": {
                    "courses": [
                        {"id": "NEEC501", "code": "NEEC501", "name": "ADVANCED CONTROL SYSTEM", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C13"},
                        {"id": "NEEC502", "code": "NEEC502", "name": "POWER SYSTEM ANALYSIS", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C13"},
                        {"id": "NEEC503", "code": "NEEC503", "name": "HVDC TRANSMISSION AND FACTS", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NEED501", "code": "NEED501", "name": "HIGH VOLTAGE ENGINEERING", "credits": "3-0-0", "category": "Theory", "venue": "LC-I-C13"},
                        {"id": "NEED503", "code": "NEED503", "name": "POWER SYSTEM DYNAMICS", "credits": "3-0-0", "category": "Theory", "venue": "LC-I-C13"},
                        {"id": "NEED504", "code": "NEED504", "name": "POWER QUALITY", "credits": "3-0-0", "category": "Theory", "venue": "LC-I-C13"},
                        {"id": "NEEC504", "code": "NEEC504", "name": "ADVANCED POWER SYSTEM LAB", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NEEC505", "code": "NEEC505", "name": "ADVANCED ELECTRICAL MACHINE LAB", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NEEC506", "code": "NEEC506", "name": "ADVANCED CONTROL SYSTEM LAB", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NEEC504"}, {"time": "10:00", "courseId": "NEEC504"}, {"time": "11:00", "courseId": "NEEC504"}, {"time": "14:00", "courseId": "NEEC501"}, {"time": "15:00", "courseId": "NEEC502"}, {"time": "16:00", "courseId": "NEEC503"}, {"time": "17:00", "courseId": "NEED501"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NEEC502"}, {"time": "15:00", "courseId": "NEEC503"}, {"time": "16:00", "courseId": "NEEC501"}, {"time": "17:00", "courseId": "NEED501"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NEEC503"}, {"time": "15:00", "courseId": "NEEC501"}, {"time": "16:00", "courseId": "NEED504"}, {"time": "17:00", "courseId": "NEED501"}],
                        "Thursday": [{"time": "09:00", "courseId": "NEEC505"}, {"time": "10:00", "courseId": "NEEC505"}, {"time": "11:00", "courseId": "NEEC505"}, {"time": "15:00", "courseId": "NEEC501"}, {"time": "16:00", "courseId": "NEEC502"}, {"time": "17:00", "courseId": "NEED503"}],
                        "Friday": [{"time": "09:00", "courseId": "NEEC506"}, {"time": "10:00", "courseId": "NEEC506"}, {"time": "11:00", "courseId": "NEEC506"}, {"time": "15:00", "courseId": "NEEC502"}, {"time": "16:00", "courseId": "NEEC503"}, {"time": "17:00", "courseId": "NEED503"}]
                    }
                }
            },
            "peed": {
                "1": {
                    "courses": [
                        {"id": "NEEC501", "code": "NEEC501", "name": "ADVANCED CONTROL SYSTEM", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEEC514", "code": "NEEC514", "name": "MODELLING OF ELECTRICAL MACHINES", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEEC515", "code": "NEEC515", "name": "CONVERTER CONTROLLED MACHINE DRIVES", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEED506", "code": "NEED506", "name": "POWER ELECTRONICS FOR RENEWABLE ENERGY SYSTEMS", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEED507", "code": "NEED507", "name": "WIRELESS POWER TRANSFER", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEED508", "code": "NEED508", "name": "DESIGN OF POWER CONVERTERS", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEED509", "code": "NEED509", "name": "ADVANCED MACHINE DRIVES", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C2"},
                        {"id": "NEEC516", "code": "NEEC516", "name": "ADVANCED POWER ELECTRONICS LAB", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NEEC505", "code": "NEEC505", "name": "ADVANCED ELECTRICAL MACHINE LAB", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NEEC506", "code": "NEEC506", "name": "ADVANCED CONTROL SYSTEM LAB", "credits": "0-0-3", "category": "Practical", "venue": "Lab"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NEEC516"}, {"time": "10:00", "courseId": "NEEC516"}, {"time": "11:00", "courseId": "NEEC516"}, {"time": "14:00", "courseId": "NEEC501"}, {"time": "15:00", "courseId": "NEEC514"}, {"time": "16:00", "courseId": "NEEC515"}, {"time": "17:00", "courseId": "NEED506"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NEEC514"}, {"time": "15:00", "courseId": "NEEC515"}, {"time": "16:00", "courseId": "NEEC501"}, {"time": "17:00", "courseId": "NEED506"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NEEC515"}, {"time": "15:00", "courseId": "NEEC501"}, {"time": "16:00", "courseId": "NEED508"}, {"time": "17:00", "courseId": "NEED506"}],
                        "Thursday": [{"time": "09:00", "courseId": "NEEC505"}, {"time": "10:00", "courseId": "NEEC505"}, {"time": "11:00", "courseId": "NEEC505"}, {"time": "15:00", "courseId": "NEEC501"}, {"time": "16:00", "courseId": "NEEC514"}, {"time": "17:00", "courseId": "NEED508"}],
                        "Friday": [{"time": "09:00", "courseId": "NEEC506"}, {"time": "10:00", "courseId": "NEEC506"}, {"time": "11:00", "courseId": "NEEC506"}, {"time": "15:00", "courseId": "NEEC514"}, {"time": "16:00", "courseId": "NEEC515"}, {"time": "17:00", "courseId": "NEED508"}]
                    }
                }
            }
        },
        "jrf": {
            "ee": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Electronics and Communication Engineering": {
        "b.tech": {
            "ece": {
                "1": {
                    "courses": [
                        {"id": "NEEE101", "code": "NEEE101", "name": "Electrical Devices and Circuits", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECC101", "code": "NECC101", "name": "Introduction to Electronics Engineering", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G4"},
                        {"id": "NECC102", "code": "NECC102", "name": "Introduction to Electronics Engineering Lab", "credits": "0-0-2", "category": "Practical", "venue": "Electronics Main Lab I (231)"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NECC101"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NECC101"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NECC101"}, {"time": "15:00", "courseId": "NEEE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NECC102"}, {"time": "09:00", "courseId": "NECC102"}, {"time": "14:00", "courseId": "NEEE101"}],
                        "Friday": [{"time": "14:00", "courseId": "NEEE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NECC201", "code": "NECC201", "name": "Electronic Devices", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G11"},
                        {"id": "NECC202", "code": "NECC202", "name": "Signals and Networks", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G11"},
                        {"id": "NECC203", "code": "NECC203", "name": "Microprocessors and Microcontrollers", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G11"},
                        {"id": "NECC204", "code": "NECC204", "name": "Signals and Networks Laboratory", "credits": "0-0-2", "category": "Practical", "venue": "Electronics Main Lab I (231)"},
                        {"id": "NECC205", "code": "NECC205", "name": "Microprocessor and Microcontroller Laboratory", "credits": "0-0-2", "category": "Practical", "venue": "Digital Electronics Lab (635)"},
                        {"id": "NECE201", "code": "NECE201", "name": "Measurement and Instrumentation", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECA201", "code": "NECA201", "name": "Digital System Design using HDL", "credits": "3-0-0", "category": "Theory", "venue": "NAC Hall"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NECC202"}, {"time": "10:00", "courseId": "NECC201"}, {"time": "11:00", "courseId": "NECC203"}, {"time": "12:00", "courseId": "NECE201"}, {"time": "16:00", "courseId": "NECC204"}, {"time": "17:00", "courseId": "NECC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NECC203"}, {"time": "10:00", "courseId": "NECC201"}, {"time": "11:00", "courseId": "NECC202"}, {"time": "12:00", "courseId": "NECE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NECA201"}, {"time": "10:00", "courseId": "NECC202"}, {"time": "11:00", "courseId": "NECC201"}, {"time": "12:00", "courseId": "NECE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NECA201"}, {"time": "09:00", "courseId": "NECC202"}, {"time": "10:00", "courseId": "NECC203"}, {"time": "16:00", "courseId": "NECC205"}, {"time": "17:00", "courseId": "NECC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NECA201"}, {"time": "09:00", "courseId": "NECC203"}, {"time": "10:00", "courseId": "NECC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "csp": {
                "1": {
                    "courses": [
                        {"id": "NECC501", "code": "NECC501", "name": "Emerging Communication Systems", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C4"},
                        {"id": "NECC502", "code": "NECC502", "name": "Mathematics for Communication Theory", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C4"},
                        {"id": "NECC503", "code": "NECC503", "name": "Wireless Networks", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C4"},
                        {"id": "NECD509", "code": "NECD509", "name": "Machine Learning", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECD554", "code": "NECD554", "name": "Internet of Things", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECC515", "code": "NECC515", "name": "5G Communication Systems Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC516", "code": "NECC516", "name": "Communication Networks Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC517", "code": "NECC517", "name": "Modeling and Simulation Lab-I", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NECC515"}, {"time": "10:00", "courseId": "NECC515"}, {"time": "11:00", "courseId": "NECC515"}, {"time": "14:00", "courseId": "NECC501"}, {"time": "15:00", "courseId": "NECC502"}, {"time": "16:00", "courseId": "NECC503"}, {"time": "17:00", "courseId": "NECD509"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NECC502"}, {"time": "15:00", "courseId": "NECC503"}, {"time": "16:00", "courseId": "NECC501"}, {"time": "17:00", "courseId": "NECD509"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NECC503"}, {"time": "15:00", "courseId": "NECC501"}, {"time": "16:00", "courseId": "NECD554"}, {"time": "17:00", "courseId": "NECD509"}],
                        "Thursday": [{"time": "09:00", "courseId": "NECC516"}, {"time": "10:00", "courseId": "NECC516"}, {"time": "11:00", "courseId": "NECC516"}, {"time": "15:00", "courseId": "NECC501"}, {"time": "16:00", "courseId": "NECC502"}, {"time": "17:00", "courseId": "NECD554"}],
                        "Friday": [{"time": "09:00", "courseId": "NECC517"}, {"time": "10:00", "courseId": "NECC517"}, {"time": "11:00", "courseId": "NECC517"}, {"time": "15:00", "courseId": "NECC502"}, {"time": "16:00", "courseId": "NECC503"}, {"time": "17:00", "courseId": "NECD554"}]
                    }
                }
            },
            "ocip": {
                "1": {
                    "courses": [
                        {"id": "NECC501", "code": "NECC501", "name": "Emerging Communication Systems", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C4"},
                        {"id": "NECC505", "code": "NECC505", "name": "Optical Fiber Communications", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C5"},
                        {"id": "NECC503", "code": "NECC503", "name": "Wireless Networks", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C4"},
                        {"id": "NECD510", "code": "NECD510", "name": "Integrated Circuits for Optical Communication", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECC515", "code": "NECC515", "name": "5G Communication Systems Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC516", "code": "NECC516", "name": "Communication Networks Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC521", "code": "NECC521", "name": "Optical Communication Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NECC515"}, {"time": "10:00", "courseId": "NECC515"}, {"time": "11:00", "courseId": "NECC515"}, {"time": "14:00", "courseId": "NECC501"}, {"time": "15:00", "courseId": "NECC505"}, {"time": "16:00", "courseId": "NECC503"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NECC505"}, {"time": "15:00", "courseId": "NECC503"}, {"time": "16:00", "courseId": "NECC501"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NECC503"}, {"time": "15:00", "courseId": "NECC501"}, {"time": "16:00", "courseId": "NECD510"}],
                        "Thursday": [{"time": "09:00", "courseId": "NECC516"}, {"time": "10:00", "courseId": "NECC516"}, {"time": "11:00", "courseId": "NECC516"}, {"time": "15:00", "courseId": "NECC501"}, {"time": "16:00", "courseId": "NECC505"}, {"time": "17:00", "courseId": "NECD510"}],
                        "Friday": [{"time": "09:00", "courseId": "NECC521"}, {"time": "10:00", "courseId": "NECC521"}, {"time": "11:00", "courseId": "NECC521"}, {"time": "15:00", "courseId": "NECC505"}, {"time": "16:00", "courseId": "NECC503"}, {"time": "17:00", "courseId": "NECD510"}]
                    }
                }
            },
            "rfme": {
                "1": {
                    "courses": [
                        {"id": "NECC501", "code": "NECC501", "name": "Emerging Communication Systems", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C4"},
                        {"id": "NECC508", "code": "NECC508", "name": "Advanced Engineering Electromagnetics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C7"},
                        {"id": "NECC509", "code": "NECC509", "name": "Microwave Measurements", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C7"},
                        {"id": "NECD521", "code": "NECD521", "name": "Electromagnetic Interference and Compatibility", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECC515", "code": "NECC515", "name": "5G Communication Systems Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC525", "code": "NECC525", "name": "RF and CAD Laboratory", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC526", "code": "NECC526", "name": "Microwave Measurements Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NECC515"}, {"time": "10:00", "courseId": "NECC515"}, {"time": "11:00", "courseId": "NECC515"}, {"time": "14:00", "courseId": "NECC501"}, {"time": "15:00", "courseId": "NECC508"}, {"time": "16:00", "courseId": "NECC509"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NECC508"}, {"time": "15:00", "courseId": "NECC509"}, {"time": "16:00", "courseId": "NECC501"}],
                        "Wednesday": [{"time": "12:00", "courseId": "NECD521"}, {"time": "14:00", "courseId": "NECC509"}, {"time": "15:00", "courseId": "NECC501"}],
                        "Thursday": [{"time": "09:00", "courseId": "NECC525"}, {"time": "10:00", "courseId": "NECC525"}, {"time": "11:00", "courseId": "NECC525"}, {"time": "12:00", "courseId": "NECD521"}, {"time": "15:00", "courseId": "NECC501"}, {"time": "16:00", "courseId": "NECC508"}],
                        "Friday": [{"time": "09:00", "courseId": "NECC526"}, {"time": "10:00", "courseId": "NECC526"}, {"time": "11:00", "courseId": "NECC526"}, {"time": "12:00", "courseId": "NECD521"}, {"time": "15:00", "courseId": "NECC508"}, {"time": "16:00", "courseId": "NECC509"}]
                    }
                }
            },
            "vlsid": {
                "1": {
                    "courses": [
                        {"id": "NECC511", "code": "NECC511", "name": "Analog IC Design", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C14"},
                        {"id": "NECC512", "code": "NECC512", "name": "Digital IC Design", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C14"},
                        {"id": "NECC513", "code": "NECC513", "name": "CAD for VLSI", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NECD508", "code": "NECD508", "name": "Test and Verification of VLSI Circuits", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NECC531", "code": "NECC531", "name": "Circuit Simulation Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC527", "code": "NECC527", "name": "HDL-based System Design Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NECC528", "code": "NECC528", "name": "VLSI Design and Project Lab-I", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NECC531"}, {"time": "10:00", "courseId": "NECC531"}, {"time": "11:00", "courseId": "NECC531"}, {"time": "14:00", "courseId": "NECC511"}, {"time": "15:00", "courseId": "NECC512"}, {"time": "16:00", "courseId": "NECC513"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NECC512"}, {"time": "15:00", "courseId": "NECC513"}, {"time": "16:00", "courseId": "NECC511"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NECC513"}, {"time": "15:00", "courseId": "NECC511"}, {"time": "16:00", "courseId": "NECD508"}],
                        "Thursday": [{"time": "09:00", "courseId": "NECC527"}, {"time": "10:00", "courseId": "NECC527"}, {"time": "11:00", "courseId": "NECC527"}, {"time": "15:00", "courseId": "NECC511"}, {"time": "16:00", "courseId": "NECC512"}, {"time": "17:00", "courseId": "NECD508"}],
                        "Friday": [{"time": "09:00", "courseId": "NECC528"}, {"time": "10:00", "courseId": "NECC528"}, {"time": "11:00", "courseId": "NECC528"}, {"time": "15:00", "courseId": "NECC512"}, {"time": "16:00", "courseId": "NECC513"}, {"time": "17:00", "courseId": "NECD508"}]
                    }
                }
            }
        },
        "jrf": {
            "ece": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Environmental Science and Engineering": {
        "b.tech": {
            "env": {
                "1": {
                    "courses": [
                        {"id": "NCYI101", "code": "NCYI101", "name": "Engineering Chemistry", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G1"},
                        {"id": "NCYI102", "code": "NCYI102", "name": "Engineering Chemistry Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NCHE101", "code": "NCHE101", "name": "Unit Operations and Unit Processes", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESC101", "code": "NESC101", "name": "Drinking Water Supply and Treatment", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESC102", "code": "NESC102", "name": "Water Pollution Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NESC101"}, {"time": "10:00", "courseId": "NCYI101"}, {"time": "14:00", "courseId": "NESC102"}, {"time": "15:00", "courseId": "NESC102"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NESC101"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NESC101"}, {"time": "09:00", "courseId": "NCHE101"}, {"time": "10:00", "courseId": "NCYI101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NCHE101"}, {"time": "10:00", "courseId": "NCYI101"}],
                        "Friday": [{"time": "08:00", "courseId": "NCHE101"}, {"time": "14:00", "courseId": "NCYI102"}, {"time": "15:00", "courseId": "NCYI102"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NESA201", "code": "NESA201", "name": "Environmental Policy and Legislation", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESE201", "code": "NESE201", "name": "Noise Pollution and Control", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESC201", "code": "NESC201", "name": "Air Pollution Control", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NESC202", "code": "NESC202", "name": "Environmental Geotechnology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NESC203", "code": "NESC203", "name": "Introduction to Ecology and Environmental Microbiology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NESC204", "code": "NESC204", "name": "Environmental Geotechnology Practical", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NESC205", "code": "NESC205", "name": "Soil and Environmental Microbiology Practical", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NESC202"}, {"time": "10:00", "courseId": "NESC201"}, {"time": "11:00", "courseId": "NESC203"}, {"time": "12:00", "courseId": "NESE201"}, {"time": "16:00", "courseId": "NESC204"}, {"time": "17:00", "courseId": "NESC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NESC203"}, {"time": "10:00", "courseId": "NESC201"}, {"time": "11:00", "courseId": "NESC202"}, {"time": "12:00", "courseId": "NESE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NESA201"}, {"time": "10:00", "courseId": "NESC202"}, {"time": "11:00", "courseId": "NESC201"}, {"time": "12:00", "courseId": "NESE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NESA201"}, {"time": "09:00", "courseId": "NESC202"}, {"time": "10:00", "courseId": "NESC203"}, {"time": "16:00", "courseId": "NESC205"}, {"time": "17:00", "courseId": "NESC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NESA201"}, {"time": "09:00", "courseId": "NESC203"}, {"time": "10:00", "courseId": "NESC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "ese": {
                "1": {
                    "courses": [
                        {"id": "NESC501", "code": "NESC501", "name": "Ecology and Environmental Microbiology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NESC502", "code": "NESC502", "name": "Water and Wastewater Engineering", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NESC503", "code": "NESC503", "name": "Air and Noise Pollution", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NESD501", "code": "NESD501", "name": "Environmental Modelling", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G11"},
                        {"id": "NESD502", "code": "NESD502", "name": "Groundwater Flow and Contaminant Transport Modelling", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESC504", "code": "NESC504", "name": "Water and Wastewater Engineering Practical", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NESC505", "code": "NESC505", "name": "Soil and Microbiology Practical", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NESC506", "code": "NESC506", "name": "Air and Noise Monitoring Practical", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NESC504"}, {"time": "10:00", "courseId": "NESC504"}, {"time": "11:00", "courseId": "NESC504"}, {"time": "14:00", "courseId": "NESC501"}, {"time": "15:00", "courseId": "NESC502"}, {"time": "16:00", "courseId": "NESC503"}, {"time": "17:00", "courseId": "NESD501"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NESC502"}, {"time": "15:00", "courseId": "NESC503"}, {"time": "16:00", "courseId": "NESC501"}, {"time": "17:00", "courseId": "NESD501"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NESC503"}, {"time": "15:00", "courseId": "NESC501"}, {"time": "16:00", "courseId": "NESD502"}, {"time": "17:00", "courseId": "NESD501"}],
                        "Thursday": [{"time": "09:00", "courseId": "NESC505"}, {"time": "10:00", "courseId": "NESC505"}, {"time": "11:00", "courseId": "NESC505"}, {"time": "15:00", "courseId": "NESC501"}, {"time": "16:00", "courseId": "NESC502"}, {"time": "17:00", "courseId": "NESD502"}],
                        "Friday": [{"time": "09:00", "courseId": "NESC506"}, {"time": "10:00", "courseId": "NESC506"}, {"time": "11:00", "courseId": "NESC506"}, {"time": "15:00", "courseId": "NESC502"}, {"time": "16:00", "courseId": "NESC503"}, {"time": "17:00", "courseId": "NESD502"}]
                    }
                }
            }
        },
        "jrf": {
            "ese": {
                "1": {
                    "courses": [
                        {"id": "NESD505", "code": "NESD505", "name": "Green Engineering concepts and Life Cycle Assessment", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESD506", "code": "NESD506", "name": "Aerosols in the Atmosphere", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESD404", "code": "NESD404", "name": "Climate Vulnerability and Risk Analysis", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESD504", "code": "NESD504", "name": "Environmental Biotechnology", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NESD401", "code": "NESD401", "name": "Biodiversity Conservation", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "11:00", "courseId": "NESD404"}, {"time": "12:00", "courseId": "NESD505"}],
                        "Tuesday": [{"time": "10:00", "courseId": "NESD506"}, {"time": "11:00", "courseId": "NESD404"}, {"time": "12:00", "courseId": "NESD504"}],
                        "Wednesday": [{"time": "11:00", "courseId": "NESD404"}, {"time": "12:00", "courseId": "NESD401"}],
                        "Thursday": [{"time": "10:00", "courseId": "NESD506"}, {"time": "11:00", "courseId": "NESD504"}, {"time": "12:00", "courseId": "NESD401"}],
                        "Friday": [{"time": "11:00", "courseId": "NESD506"}, {"time": "12:00", "courseId": "NESD401"}]
                    }
                }
            }
        }
    },
    "Fuel, Minerals and Metallurgical Engineering": {
        "b.tech": {
            "mlmte": {
                "1": {
                    "courses": [
                        {"id": "NFMC101", "code": "NFMC101", "name": "Introduction to Metallurgical Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMC102", "code": "NFMC102", "name": "Introduction to Metallurgical Engineering Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMNE101", "code": "NMNE101", "name": "Mine to Mill Operations", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NFMC101"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NFMC101"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NFMC101"}, {"time": "15:00", "courseId": "NMNE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NFMC102"}, {"time": "09:00", "courseId": "NFMC102"}, {"time": "14:00", "courseId": "NMNE101"}],
                        "Friday": [{"time": "14:00", "courseId": "NMNE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NFMA201", "code": "NFMA201", "name": "Communition and Classification", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMC201", "code": "NFMC201", "name": "Thermodynamics and Kinetics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC202", "code": "NFMC202", "name": "Extractive Metallurgy", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC203", "code": "NFMC203", "name": "Physical Separation Processes I", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC204", "code": "NFMC204", "name": "Communition and Classification Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NFMC205", "code": "NFMC205", "name": "Extractive Metallurgy Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLE201", "code": "NGLE201", "name": "Geology for Engineering and Sciences", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NFMC202"}, {"time": "10:00", "courseId": "NFMC201"}, {"time": "11:00", "courseId": "NFMC203"}, {"time": "12:00", "courseId": "NGLE201"}, {"time": "16:00", "courseId": "NFMC204"}, {"time": "17:00", "courseId": "NFMC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NFMC203"}, {"time": "10:00", "courseId": "NFMC201"}, {"time": "11:00", "courseId": "NFMC202"}, {"time": "12:00", "courseId": "NGLE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NFMA201"}, {"time": "10:00", "courseId": "NFMC202"}, {"time": "11:00", "courseId": "NFMC201"}, {"time": "12:00", "courseId": "NGLE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NFMA201"}, {"time": "09:00", "courseId": "NFMC202"}, {"time": "10:00", "courseId": "NFMC203"}, {"time": "16:00", "courseId": "NFMC205"}, {"time": "17:00", "courseId": "NFMC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NFMA201"}, {"time": "09:00", "courseId": "NFMC203"}, {"time": "10:00", "courseId": "NFMC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "fee": {
                "1": {
                    "courses": [
                        {"id": "NFMC522", "code": "NFMC522", "name": "Fuel Technology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC502", "code": "NFMC502", "name": "Coal & Mineral Beneficiation", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC523", "code": "NFMC523", "name": "Alternate Energy Systems", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMD510", "code": "NFMD510", "name": "Biofuels", "credits": "3-0-0", "category": "Theory", "venue": "LC-I-C12"},
                        {"id": "NFMD501", "code": "NFMD501", "name": "Powerplant Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMC524", "code": "NFMC524", "name": "Thermochemical Conversion Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NFMC505", "code": "NFMC505", "name": "Mineral Processing Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NFMC506", "code": "NFMC506", "name": "Fuel Technology Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NFMC524"}, {"time": "10:00", "courseId": "NFMC524"}, {"time": "11:00", "courseId": "NFMC524"}, {"time": "14:00", "courseId": "NFMC522"}, {"time": "15:00", "courseId": "NFMC502"}, {"time": "16:00", "courseId": "NFMC523"}, {"time": "17:00", "courseId": "NFMD510"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NFMC502"}, {"time": "15:00", "courseId": "NFMC523"}, {"time": "16:00", "courseId": "NFMC522"}, {"time": "17:00", "courseId": "NFMD510"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NFMC523"}, {"time": "15:00", "courseId": "NFMC522"}, {"time": "16:00", "courseId": "NFMD501"}, {"time": "17:00", "courseId": "NFMD510"}],
                        "Thursday": [{"time": "09:00", "courseId": "NFMC505"}, {"time": "10:00", "courseId": "NFMC505"}, {"time": "11:00", "courseId": "NFMC505"}, {"time": "15:00", "courseId": "NFMC522"}, {"time": "16:00", "courseId": "NFMC502"}, {"time": "17:00", "courseId": "NFMD501"}],
                        "Friday": [{"time": "09:00", "courseId": "NFMC506"}, {"time": "10:00", "courseId": "NFMC506"}, {"time": "11:00", "courseId": "NFMC506"}, {"time": "15:00", "courseId": "NFMC502"}, {"time": "16:00", "courseId": "NFMC523"}, {"time": "17:00", "courseId": "NFMD501"}]
                    }
                }
            },
            "mle": {
                "1": {
                    "courses": [
                        {"id": "NFMC501", "code": "NFMC501", "name": "Size Preparation Technology", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC502", "code": "NFMC502", "name": "Coal & Mineral Beneficiation", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC503", "code": "NFMC503", "name": "Process Metallurgy", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMD502", "code": "NFMD502", "name": "Dewatering and Drying", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMD513", "code": "NFMD513", "name": "Critical and Nuclear Materials Resource Recovery", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMC504", "code": "NFMC504", "name": "Non-ferrous Extractive Metallurgy Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NFMC505", "code": "NFMC505", "name": "Mineral Processing Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NFMC506", "code": "NFMC506", "name": "Fuel Technology Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NFMC504"}, {"time": "10:00", "courseId": "NFMC504"}, {"time": "11:00", "courseId": "NFMC504"}, {"time": "14:00", "courseId": "NFMC501"}, {"time": "15:00", "courseId": "NFMC502"}, {"time": "16:00", "courseId": "NFMC503"}, {"time": "17:00", "courseId": "NFMD502"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NFMC502"}, {"time": "15:00", "courseId": "NFMC503"}, {"time": "16:00", "courseId": "NFMC501"}, {"time": "17:00", "courseId": "NFMD502"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NFMC503"}, {"time": "15:00", "courseId": "NFMC501"}, {"time": "16:00", "courseId": "NFMD513"}, {"time": "17:00", "courseId": "NFMD502"}],
                        "Thursday": [{"time": "09:00", "courseId": "NFMC505"}, {"time": "10:00", "courseId": "NFMC505"}, {"time": "11:00", "courseId": "NFMC505"}, {"time": "15:00", "courseId": "NFMC501"}, {"time": "16:00", "courseId": "NFMC502"}, {"time": "17:00", "courseId": "NFMD513"}],
                        "Friday": [{"time": "09:00", "courseId": "NFMC506"}, {"time": "10:00", "courseId": "NFMC506"}, {"time": "11:00", "courseId": "NFMC506"}, {"time": "15:00", "courseId": "NFMC502"}, {"time": "16:00", "courseId": "NFMC503"}, {"time": "17:00", "courseId": "NFMD513"}]
                    }
                }
            },
            "mte": {
                "1": {
                    "courses": [
                        {"id": "NFMC513", "code": "NFMC513", "name": "Mechanical Behaviour of Materials", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC514", "code": "NFMC514", "name": "Advanced Thermodynamics and Kinetics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMC503", "code": "NFMC503", "name": "Process Metallurgy", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NFMD504", "code": "NFMD504", "name": "Numerical Methods in Metallurgical Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMD505", "code": "NFMD505", "name": "Advanced Materials and Applications", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NFMC504", "code": "NFMC504", "name": "Non-ferrous Extractive Metallurgy Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NFMC515", "code": "NFMC515", "name": "Mechanical Behaviour of Materials Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NFMC516", "code": "NFMC516", "name": "Computer Applications in Metallurgical Engineering lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NFMC504"}, {"time": "10:00", "courseId": "NFMC504"}, {"time": "11:00", "courseId": "NFMC504"}, {"time": "14:00", "courseId": "NFMC513"}, {"time": "15:00", "courseId": "NFMC514"}, {"time": "16:00", "courseId": "NFMC503"}, {"time": "17:00", "courseId": "NFMD504"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NFMC514"}, {"time": "15:00", "courseId": "NFMC503"}, {"time": "16:00", "courseId": "NFMC513"}, {"time": "17:00", "courseId": "NFMD504"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NFMC503"}, {"time": "15:00", "courseId": "NFMC513"}, {"time": "16:00", "courseId": "NFMD505"}, {"time": "17:00", "courseId": "NFMD504"}],
                        "Thursday": [{"time": "09:00", "courseId": "NFMC515"}, {"time": "10:00", "courseId": "NFMC515"}, {"time": "11:00", "courseId": "NFMC515"}, {"time": "15:00", "courseId": "NFMC513"}, {"time": "16:00", "courseId": "NFMC514"}, {"time": "17:00", "courseId": "NFMD505"}],
                        "Friday": [{"time": "09:00", "courseId": "NFMC516"}, {"time": "10:00", "courseId": "NFMC516"}, {"time": "11:00", "courseId": "NFMC516"}, {"time": "15:00", "courseId": "NFMC514"}, {"time": "16:00", "courseId": "NFMC503"}, {"time": "17:00", "courseId": "NFMD505"}]
                    }
                }
            }
        },
        "jrf": {
            "fmme": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Mathematics and Computing": {
        "b.tech": {
            "m&c": {
                "1": {
                    "courses": [
                        {"id": "NMCC111", "code": "NMCC111", "name": "Algebra", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMCC112", "code": "NMCC112", "name": "Computing Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NECE101", "code": "NECE101", "name": "Basics of Electronics Engineering", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G5"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NMCC111"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMCC111"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMCC111"}, {"time": "15:00", "courseId": "NECE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMCC112"}, {"time": "09:00", "courseId": "NMCC112"}, {"time": "14:00", "courseId": "NECE101"}],
                        "Friday": [{"time": "14:00", "courseId": "NECE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NMCA201", "code": "NMCA201", "name": "Discrete Mathematics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G7"},
                        {"id": "NMCE201", "code": "NMCE201", "name": "Basics on Probability and Statistics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G7"},
                        {"id": "NMCC201", "code": "NMCC201", "name": "Algebra", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G7"},
                        {"id": "NMCC202", "code": "NMCC202", "name": "Design and Analysis of Algorithms", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G7"},
                        {"id": "NMCC203", "code": "NMCC203", "name": "Differential Equations", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G7"},
                        {"id": "NMCC204", "code": "NMCC204", "name": "Computing Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMCC205", "code": "NMCC205", "name": "Design and Analysis of Algorithms Laboratory", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMCC202"}, {"time": "10:00", "courseId": "NMCC201"}, {"time": "11:00", "courseId": "NMCC203"}, {"time": "12:00", "courseId": "NMCE201"}, {"time": "16:00", "courseId": "NMCC204"}, {"time": "17:00", "courseId": "NMCC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NMCC203"}, {"time": "10:00", "courseId": "NMCC201"}, {"time": "11:00", "courseId": "NMCC202"}, {"time": "12:00", "courseId": "NMCE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NMCA201"}, {"time": "10:00", "courseId": "NMCC202"}, {"time": "11:00", "courseId": "NMCC201"}, {"time": "12:00", "courseId": "NMCE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMCA201"}, {"time": "09:00", "courseId": "NMCC202"}, {"time": "10:00", "courseId": "NMCC203"}, {"time": "16:00", "courseId": "NMCC205"}, {"time": "17:00", "courseId": "NMCC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NMCA201"}, {"time": "09:00", "courseId": "NMCC203"}, {"time": "10:00", "courseId": "NMCC201"}]
                    }
                }
            }
        },
        "m.sc": {
            "m&c": {
                "1": {
                    "courses": [
                        {"id": "NMCC513", "code": "NMCC513", "name": "Probability & Statistics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCC514", "code": "NMCC514", "name": "Advanced Algebra", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCC515", "code": "NMCC515", "name": "Differential Equations", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMCC516", "code": "NMCC516", "name": "Advanced Numerical Methods", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G15"},
                        {"id": "NMCC517", "code": "NMCC517", "name": "Data Structures", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCC518", "code": "NMCC518", "name": "Advanced Numerical Methods Practical", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMCC519", "code": "NMCC519", "name": "Data Structures Practical", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NMCC513"}, {"time": "16:00", "courseId": "NMCC514"}, {"time": "17:00", "courseId": "NMCC515"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NMCC516"}, {"time": "12:00", "courseId": "NMCC517"}, {"time": "14:00", "courseId": "NMCC513"}, {"time": "16:00", "courseId": "NMCC515", "venue": "LC-II-G15"}, {"time": "17:00", "courseId": "NMCC514"}],
                        "Wednesday": [{"time": "10:00", "courseId": "NMCC516"}, {"time": "14:00", "courseId": "NMCC513"}, {"time": "16:00", "courseId": "NMCC517"}, {"time": "17:00", "courseId": "NMCC515", "venue": "LC-II-G15"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMCC516"}, {"time": "10:00", "courseId": "NMCC519"}, {"time": "11:00", "courseId": "NMCC519"}, {"time": "12:00", "courseId": "NMCC519"}, {"time": "16:00", "courseId": "NMCC514"}, {"time": "17:00", "courseId": "NMCC513"}],
                        "Friday": [{"time": "09:00", "courseId": "NMCC518"}, {"time": "10:00", "courseId": "NMCC518"}, {"time": "11:00", "courseId": "NMCC518"}, {"time": "15:00", "courseId": "NMCC517"}, {"time": "16:00", "courseId": "NMCC515"}, {"time": "17:00", "courseId": "NMCC514"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NMCC526", "code": "NMCC526", "name": "Design and Analysis of Algorithms", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCC527", "code": "NMCC527", "name": "Computational Fluid Dynamics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCD508", "code": "NMCD508", "name": "Big Data", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G15"},
                        {"id": "NMCD518", "code": "NMCD518", "name": "Optimization Techniques", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G15"},
                        {"id": "NMCC595", "code": "NMCC595", "name": "Research Methodology", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCC528", "code": "NMCC528", "name": "Design and Analysis of Algorithms Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMCC529", "code": "NMCC529", "name": "Computational Fluid Dynamics Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMCC595"}, {"time": "10:00", "courseId": "NMCC526"}, {"time": "11:00", "courseId": "NMCC527"}, {"time": "12:00", "courseId": "NMCD508"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NMCC527"}, {"time": "10:00", "courseId": "NMCD518"}, {"time": "11:00", "courseId": "NMCC526"}, {"time": "12:00", "courseId": "NMCD508"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NMCD518"}, {"time": "10:00", "courseId": "NMCC526"}, {"time": "11:00", "courseId": "NMCC595"}, {"time": "15:00", "courseId": "NMCC528"}, {"time": "16:00", "courseId": "NMCC528"}, {"time": "17:00", "courseId": "NMCC528"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMCC527"}, {"time": "10:00", "courseId": "NMCD518"}, {"time": "11:00", "courseId": "NMCD508"}],
                        "Friday": [{"time": "09:00", "courseId": "NMCC595"}, {"time": "10:00", "courseId": "NMCC527"}, {"time": "11:00", "courseId": "NMCC526"}, {"time": "15:00", "courseId": "NMCC529"}, {"time": "16:00", "courseId": "NMCC529"}, {"time": "17:00", "courseId": "NMCC529"}]
                    }
                }
            }
        },
        "m.tech": {
            "da": {
                "1": {
                    "courses": [
                        {"id": "NMCC501", "code": "NMCC501", "name": "Numerical Linear Algebra", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C15"},
                        {"id": "NMCC502", "code": "NMCC502", "name": "Fundamentals of Machine Learning", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C15"},
                        {"id": "NMCC503", "code": "NMCC503", "name": "Statistics in Decision Makings", "credits": "3-1-0", "category": "Theory", "venue": "LC-I-C15"},
                        {"id": "NMCD510", "code": "NMCD510", "name": "GPU Computing", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G15"},
                        {"id": "NMCD535", "code": "NMCD535", "name": "Statistical Inference", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C11"},
                        {"id": "NMCC504", "code": "NMCC504", "name": "Numerical Linear Algebra Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMCC505", "code": "NMCC505", "name": "Fundamentals of Machine Learning Practical", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMCC506", "code": "NMCC506", "name": "Statistics in Decision Makings Practical", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMCC504"}, {"time": "10:00", "courseId": "NMCC504"}, {"time": "11:00", "courseId": "NMCC504"}, {"time": "15:00", "courseId": "NMCD510"}, {"time": "16:00", "courseId": "NMCC503"}, {"time": "17:00", "courseId": "NMCC501"}, {"time": "18:00", "courseId": "NMCC502"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NMCD535"}, {"time": "16:00", "courseId": "NMCC503"}, {"time": "18:00", "courseId": "NMCC502"}],
                        "Wednesday": [{"time": "10:00", "courseId": "NMCC505"}, {"time": "11:00", "courseId": "NMCC505"}, {"time": "12:00", "courseId": "NMCC505"}, {"time": "15:00", "courseId": "NMCC501"}, {"time": "17:00", "courseId": "NMCC502"}],
                        "Thursday": [{"time": "12:00", "courseId": "NMCD535"}, {"time": "14:00", "courseId": "NMCC501"}, {"time": "15:00", "courseId": "NMCD510"}, {"time": "16:00", "courseId": "NMCC503"}],
                        "Friday": [{"time": "09:00", "courseId": "NMCC506"}, {"time": "10:00", "courseId": "NMCC506"}, {"time": "11:00", "courseId": "NMCC506"}, {"time": "12:00", "courseId": "NMCD535"}, {"time": "14:00", "courseId": "NMCC501"}, {"time": "16:00", "courseId": "NMCC503"}, {"time": "17:00", "courseId": "NMCC502"}]
                    }
                }
            }
        },
        "jrf": {
            "math": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Mechanical Engineering": {
        "b.tech": {
            "mech": {
                "1": {
                    "courses": [
                        {"id": "NEEE101", "code": "NEEE101", "name": "Electrical Devices and Circuits", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPHI101", "code": "NPHI101", "name": "Engineering Physics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G4"},
                        {"id": "NPHI102", "code": "NPHI102", "name": "Engineering Physics Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMEC101", "code": "NMEC101", "name": "Engineering Mechanics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC102", "code": "NMEC102", "name": "Engineering Mechanic Lab", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NMEC101"}, {"time": "14:00", "courseId": "NMEC102"}, {"time": "15:00", "courseId": "NMEC102"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NMEC101"}, {"time": "09:00", "courseId": "NPHI101"}, {"time": "14:00", "courseId": "NPHI102"}, {"time": "15:00", "courseId": "NPHI102"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NMEC101"}, {"time": "09:00", "courseId": "NEEE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NEEE101"}, {"time": "11:00", "courseId": "NPHI101"}],
                        "Friday": [{"time": "08:00", "courseId": "NEEE101"}, {"time": "09:00", "courseId": "NPHI101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NMEA201", "code": "NMEA201", "name": "Introduction to MATLAB and SIMULINK", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC201", "code": "NMEC201", "name": "Solid Mechanics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC202", "code": "NMEC202", "name": "Fluid Mechanics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC203", "code": "NMEC203", "name": "Kinematics of Machines", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC204", "code": "NMEC204", "name": "Fluid Mechanics and Fluid Machines Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMEC205", "code": "NMEC205", "name": "Applied Mechanics Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMEE201", "code": "NMEE201", "name": "Engineering Materials", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMEC202"}, {"time": "10:00", "courseId": "NMEC201"}, {"time": "11:00", "courseId": "NMEC203"}, {"time": "12:00", "courseId": "NMEE201"}, {"time": "16:00", "courseId": "NMEC204"}, {"time": "17:00", "courseId": "NMEC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NMEC203"}, {"time": "10:00", "courseId": "NMEC201"}, {"time": "11:00", "courseId": "NMEC202"}, {"time": "12:00", "courseId": "NMEE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NMEA201"}, {"time": "10:00", "courseId": "NMEC202"}, {"time": "11:00", "courseId": "NMEC201"}, {"time": "12:00", "courseId": "NMEE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMEA201"}, {"time": "09:00", "courseId": "NMEC202"}, {"time": "10:00", "courseId": "NMEC203"}, {"time": "16:00", "courseId": "NMEC205"}, {"time": "17:00", "courseId": "NMEC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NMEA201"}, {"time": "09:00", "courseId": "NMEC203"}, {"time": "10:00", "courseId": "NMEC201"}]
                    }
                }
            },
            "mme": {
                "1": {
                    "courses": [
                        {"id": "NEEE101", "code": "NEEE101", "name": "Electrical Devices and Circuits", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC101", "code": "NMEC101", "name": "Engineering Mechanics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC102", "code": "NMEC102", "name": "Engineering Mechanic Lab", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NMEC101"}, {"time": "14:00", "courseId": "NMEC102"}, {"time": "15:00", "courseId": "NMEC102"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NMEC101"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NMEC101"}, {"time": "09:00", "courseId": "NEEE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NEEE101"}],
                        "Friday": [{"time": "08:00", "courseId": "NEEE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NMEA201", "code": "NMEA201", "name": "Introduction to MATLAB and SIMULINK", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEE201", "code": "NMEE201", "name": "Engineering Materials", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMMC201", "code": "NMMC201", "name": "Strength of Materials", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMMC202", "code": "NMMC202", "name": "Mechanics of Fluids", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMMC203", "code": "NMMC203", "name": "Theory of Machines", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMMC204", "code": "NMMC204", "name": "Strength of Materials and Theory of Machines Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMMC205", "code": "NMMC205", "name": "Fluid Mechanics and Machines Laboratory", "credits": "0-0-2", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMMC202"}, {"time": "10:00", "courseId": "NMMC201"}, {"time": "11:00", "courseId": "NMMC203"}, {"time": "12:00", "courseId": "NMEE201"}, {"time": "16:00", "courseId": "NMMC204"}, {"time": "17:00", "courseId": "NMMC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NMMC203"}, {"time": "10:00", "courseId": "NMMC201"}, {"time": "11:00", "courseId": "NMMC202"}, {"time": "12:00", "courseId": "NMEE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NMEA201"}, {"time": "10:00", "courseId": "NMMC202"}, {"time": "11:00", "courseId": "NMMC201"}, {"time": "12:00", "courseId": "NMEE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMEA201"}, {"time": "09:00", "courseId": "NMMC202"}, {"time": "10:00", "courseId": "NMMC203"}, {"time": "16:00", "courseId": "NMMC205"}, {"time": "17:00", "courseId": "NMMC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NMEA201"}, {"time": "09:00", "courseId": "NMMC203"}, {"time": "10:00", "courseId": "NMMC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "mech+mfg": {
                "1": {
                    "courses": [
                        {"id": "NMEC501", "code": "NMEC501", "name": "Machining Science", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC502", "code": "NMEC502", "name": "Thermo Production Process", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC503", "code": "NMEC503", "name": "Theory of Metal Forming", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMED518", "code": "NMED518", "name": "Surface Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMED531", "code": "NMED531", "name": "Introduction to Machine Learning", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC504", "code": "NMEC504", "name": "Thermo-Production Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMEC505", "code": "NMEC505", "name": "Modelling and Simulation Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMEC506", "code": "NMEC506", "name": "Machining Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMEC504"}, {"time": "10:00", "courseId": "NMEC504"}, {"time": "11:00", "courseId": "NMEC504"}, {"time": "14:00", "courseId": "NMEC501"}, {"time": "15:00", "courseId": "NMEC502"}, {"time": "16:00", "courseId": "NMEC503"}, {"time": "17:00", "courseId": "NMED518"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMEC502"}, {"time": "15:00", "courseId": "NMEC503"}, {"time": "16:00", "courseId": "NMEC501"}, {"time": "17:00", "courseId": "NMED518"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMEC503"}, {"time": "15:00", "courseId": "NMEC501"}, {"time": "16:00", "courseId": "NMED531"}, {"time": "17:00", "courseId": "NMED518"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMEC505"}, {"time": "10:00", "courseId": "NMEC505"}, {"time": "11:00", "courseId": "NMEC505"}, {"time": "15:00", "courseId": "NMEC501"}, {"time": "16:00", "courseId": "NMEC502"}, {"time": "17:00", "courseId": "NMED531"}],
                        "Friday": [{"time": "10:00", "courseId": "NMEC506"}, {"time": "11:00", "courseId": "NMEC506"}, {"time": "12:00", "courseId": "NMEC506"}, {"time": "15:00", "courseId": "NMEC502"}, {"time": "16:00", "courseId": "NMEC503"}, {"time": "17:00", "courseId": "NMED531"}]
                    }
                }
            },
            "mee": {
                "1": {
                    "courses": [
                        {"id": "NMEC507", "code": "NMEC507", "name": "Theory of Elasticity", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC508", "code": "NMEC508", "name": "Mechanical Vibration", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC509", "code": "NMEC509", "name": "Finite Element Methods", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMED525", "code": "NMED525", "name": "Bearing Design and Lubrication", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMED521", "code": "NMED521", "name": "Design of Fluid Power Systems", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC510", "code": "NMEC510", "name": "Computation Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMEC511", "code": "NMEC511", "name": "Mechanical Vibration Lab", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMEC512", "code": "NMEC512", "name": "Structural Modelling and Simulation lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMEC510"}, {"time": "10:00", "courseId": "NMEC510"}, {"time": "11:00", "courseId": "NMEC510"}, {"time": "14:00", "courseId": "NMEC507"}, {"time": "15:00", "courseId": "NMEC508"}, {"time": "16:00", "courseId": "NMEC509"}, {"time": "17:00", "courseId": "NMED525"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMEC508"}, {"time": "15:00", "courseId": "NMEC509"}, {"time": "16:00", "courseId": "NMEC507"}, {"time": "17:00", "courseId": "NMED525"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMEC509"}, {"time": "15:00", "courseId": "NMEC507"}, {"time": "16:00", "courseId": "NMED521"}, {"time": "17:00", "courseId": "NMED525"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMEC511"}, {"time": "10:00", "courseId": "NMEC511"}, {"time": "11:00", "courseId": "NMEC511"}, {"time": "15:00", "courseId": "NMEC507"}, {"time": "16:00", "courseId": "NMEC508"}, {"time": "17:00", "courseId": "NMED521"}],
                        "Friday": [{"time": "09:00", "courseId": "NMEC512"}, {"time": "10:00", "courseId": "NMEC512"}, {"time": "11:00", "courseId": "NMEC512"}, {"time": "15:00", "courseId": "NMEC508"}, {"time": "16:00", "courseId": "NMEC509"}, {"time": "17:00", "courseId": "NMED521"}]
                    }
                }
            },
            "mech+te": {
                "1": {
                    "courses": [
                        {"id": "NMEC513", "code": "NMEC513", "name": "Numerical Methods", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC514", "code": "NMEC514", "name": "Advanced Fluid Dynamics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMEC515", "code": "NMEC515", "name": "Advanced Thermodynamics", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NMED512", "code": "NMED512", "name": "Microfluidics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMED532", "code": "NMED532", "name": "Green Energy", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMED514", "code": "NMED514", "name": "Solar Energy", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMEC516", "code": "NMEC516", "name": "Thermo-Fluids Lab-I", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMEC517", "code": "NMEC517", "name": "Thermo-Fluids Lab-II", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NMEC518", "code": "NMEC518", "name": "Computing Lab", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMEC516"}, {"time": "10:00", "courseId": "NMEC516"}, {"time": "11:00", "courseId": "NMEC516"}, {"time": "14:00", "courseId": "NMEC513"}, {"time": "15:00", "courseId": "NMEC514"}, {"time": "16:00", "courseId": "NMEC515"}, {"time": "17:00", "courseId": "NMED512"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMEC514"}, {"time": "15:00", "courseId": "NMEC515"}, {"time": "16:00", "courseId": "NMEC513"}, {"time": "17:00", "courseId": "NMED532"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMEC515"}, {"time": "15:00", "courseId": "NMEC513"}, {"time": "16:00", "courseId": "NMED514"}, {"time": "17:00", "courseId": "NMED512"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMEC517"}, {"time": "10:00", "courseId": "NMEC517"}, {"time": "11:00", "courseId": "NMEC517"}, {"time": "15:00", "courseId": "NMEC513"}, {"time": "16:00", "courseId": "NMEC514"}, {"time": "17:00", "courseId": "NMED514"}],
                        "Friday": [{"time": "09:00", "courseId": "NMEC518"}, {"time": "10:00", "courseId": "NMEC518"}, {"time": "11:00", "courseId": "NMEC518"}, {"time": "15:00", "courseId": "NMEC514"}, {"time": "16:00", "courseId": "NMEC515"}, {"time": "17:00", "courseId": "NMED514"}]
                    }
                }
            }
        },
        "jrf": {
            "mech": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Mining Engineering": {
        "b.tech": {
            "me": {
                "1": {
                    "courses": [
                        {"id": "NPHI101", "code": "NPHI101", "name": "Engineering Physics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G4"},
                        {"id": "NPHI102", "code": "NPHI102", "name": "Engineering Physics Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NMNC101", "code": "NMNC101", "name": "Mine Economics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-G4"},
                        {"id": "NMNC102", "code": "NMNC102", "name": "Mining Technology Lab", "credits": "0-0-2", "category": "Practical", "venue": "CAMPAD Lab"},
                        {"id": "NMEE101", "code": "NMEE101", "name": "Mechanics for Engineers", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NMNC101"}, {"time": "14:00", "courseId": "NMNC102"}, {"time": "15:00", "courseId": "NMNC102"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NMNC101"}, {"time": "10:00", "courseId": "NPHI101"}, {"time": "14:00", "courseId": "NMNC102"}, {"time": "15:00", "courseId": "NMNC102"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NMNC101"}, {"time": "09:00", "courseId": "NMEE101"}, {"time": "14:00", "courseId": "NPHI102"}, {"time": "15:00", "courseId": "NPHI102"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMEE101"}, {"time": "09:00", "courseId": "NPHI101"}],
                        "Friday": [{"time": "08:00", "courseId": "NMEE101"}, {"time": "10:00", "courseId": "NPHI101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NCSA201", "code": "NCSA201", "name": "Cyber Threat Awareness and Prevention", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMNC201", "code": "NMNC201", "name": "Mine Surveying", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G12"},
                        {"id": "NMNC202", "code": "NMNC202", "name": "Rock Mechanics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G12"},
                        {"id": "NMNC203", "code": "NMNC203", "name": "Surface Mining", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-G12"},
                        {"id": "NMNC204", "code": "NMNC204", "name": "Mine Surveying Practical", "credits": "0-0-2", "category": "Practical", "venue": "Mine Survey Lab"},
                        {"id": "NMNC205", "code": "NMNC205", "name": "Rock Mechanics Practical", "credits": "0-0-2", "category": "Practical", "venue": "Rock Mechanic Lab"},
                        {"id": "NGLE201", "code": "NGLE201", "name": "Geology for Engineering and Sciences", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMNC202"}, {"time": "10:00", "courseId": "NMNC201"}, {"time": "11:00", "courseId": "NMNC203"}, {"time": "12:00", "courseId": "NGLE201"}, {"time": "16:00", "courseId": "NMNC204"}, {"time": "17:00", "courseId": "NMNC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NMNC203"}, {"time": "10:00", "courseId": "NMNC201"}, {"time": "11:00", "courseId": "NMNC202"}, {"time": "12:00", "courseId": "NGLE201"}, {"time": "16:00", "courseId": "NMNC204"}, {"time": "17:00", "courseId": "NMNC204"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NCSA201"}, {"time": "10:00", "courseId": "NMNC202"}, {"time": "11:00", "courseId": "NMNC201"}, {"time": "12:00", "courseId": "NGLE201"}, {"time": "16:00", "courseId": "NMNC205"}, {"time": "17:00", "courseId": "NMNC205"}],
                        "Thursday": [{"time": "08:00", "courseId": "NCSA201"}, {"time": "09:00", "courseId": "NMNC202"}, {"time": "10:00", "courseId": "NMNC203"}, {"time": "16:00", "courseId": "NMNC205"}, {"time": "17:00", "courseId": "NMNC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NCSA201"}, {"time": "09:00", "courseId": "NMNC203"}, {"time": "10:00", "courseId": "NMNC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "me": {
                "1": {
                    "courses": [
                        {"id": "NMNC501", "code": "NMNC501", "name": "Computational Geomechanics and Ground Control", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMNC502", "code": "NMNC502", "name": "Computational Subsurface Ventilation and Environment", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMNC503", "code": "NMNC503", "name": "Risk and Workplace Safety Management", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMND501", "code": "NMND501", "name": "Managerial Decision Making", "credits": "3-0-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMND503", "code": "NMND503", "name": "Modern Blasting Technology in Mining", "credits": "3-0-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMNC504", "code": "NMNC504", "name": "Computational Geomechanics and Ground Control Lab", "credits": "0-0-3", "category": "Practical", "venue": "Rock Mechanic Lab"},
                        {"id": "NMNC505", "code": "NMNC505", "name": "Computational Subsurface Ventilation and Environment Lab", "credits": "0-0-3", "category": "Practical", "venue": "Mine Ventilation Lab"},
                        {"id": "NMNC506", "code": "NMNC506", "name": "Numerical Modelling Lab", "credits": "0-0-3", "category": "Practical", "venue": "CAMPAD Lab"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMNC504"}, {"time": "10:00", "courseId": "NMNC504"}, {"time": "11:00", "courseId": "NMNC504"}, {"time": "14:00", "courseId": "NMNC501"}, {"time": "15:00", "courseId": "NMNC502"}, {"time": "16:00", "courseId": "NMNC503"}, {"time": "17:00", "courseId": "NMND501"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMNC502"}, {"time": "15:00", "courseId": "NMNC503"}, {"time": "16:00", "courseId": "NMNC501"}, {"time": "17:00", "courseId": "NMND501"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMNC503"}, {"time": "15:00", "courseId": "NMNC501"}, {"time": "16:00", "courseId": "NMND503"}, {"time": "17:00", "courseId": "NMND501"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMNC505"}, {"time": "10:00", "courseId": "NMNC505"}, {"time": "11:00", "courseId": "NMNC505"}, {"time": "15:00", "courseId": "NMNC501"}, {"time": "16:00", "courseId": "NMNC502"}, {"time": "17:00", "courseId": "NMND503"}],
                        "Friday": [{"time": "09:00", "courseId": "NMNC506"}, {"time": "10:00", "courseId": "NMNC506"}, {"time": "11:00", "courseId": "NMNC506"}, {"time": "15:00", "courseId": "NMNC502"}, {"time": "16:00", "courseId": "NMNC503"}, {"time": "17:00", "courseId": "NMND503"}]
                    }
                }
            },
            "geo": {
                "1": {
                    "courses": [
                        {"id": "NMNC509", "code": "NMNC509", "name": "Mine Surveying Techniques", "credits": "3-1-0", "category": "Theory", "venue": "PG Lab-1 Geomatics"},
                        {"id": "NMNC510", "code": "NMNC510", "name": "Geographical Information System", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN2"},
                        {"id": "NMNC511", "code": "NMNC511", "name": "Remote Sensing and Digital Image Processing", "credits": "3-1-0", "category": "Theory", "venue": "PG Lab-1 Geomatics"},
                        {"id": "NMND502", "code": "NMND502", "name": "Geospatial Technologies for Natural Resources", "credits": "3-0-0", "category": "Theory", "venue": "PG Lab-1 Geomatics"},
                        {"id": "NMND507", "code": "NMND507", "name": "UAV Data Mapping and Applications", "credits": "3-0-0", "category": "Theory", "venue": "PG Lab-1 Geomatics"},
                        {"id": "NMNC512", "code": "NMNC512", "name": "Remote Sensing and Image Processing Lab", "credits": "0-0-3", "category": "Practical", "venue": "CAMPAD Lab"},
                        {"id": "NMNC513", "code": "NMNC513", "name": "GIS Lab", "credits": "0-0-3", "category": "Practical", "venue": "CAMPAD Lab"},
                        {"id": "NMNC514", "code": "NMNC514", "name": "Advanced Surveying Lab", "credits": "0-0-3", "category": "Practical", "venue": "Mine Survey Lab"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMNC512"}, {"time": "10:00", "courseId": "NMNC512"}, {"time": "11:00", "courseId": "NMNC512"}, {"time": "14:00", "courseId": "NMNC509"}, {"time": "15:00", "courseId": "NMNC510"}, {"time": "16:00", "courseId": "NMNC511"}, {"time": "17:00", "courseId": "NMND502"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMNC510"}, {"time": "15:00", "courseId": "NMNC511"}, {"time": "16:00", "courseId": "NMNC509"}, {"time": "17:00", "courseId": "NMND502"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMNC511"}, {"time": "15:00", "courseId": "NMNC509"}, {"time": "16:00", "courseId": "NMND507"}, {"time": "17:00", "courseId": "NMND502"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMNC513"}, {"time": "10:00", "courseId": "NMNC513"}, {"time": "11:00", "courseId": "NMNC513"}, {"time": "15:00", "courseId": "NMNC509"}, {"time": "16:00", "courseId": "NMNC510"}, {"time": "17:00", "courseId": "NMND507"}],
                        "Friday": [{"time": "09:00", "courseId": "NMNC514"}, {"time": "10:00", "courseId": "NMNC514"}, {"time": "11:00", "courseId": "NMNC514"}, {"time": "15:00", "courseId": "NMNC510"}, {"time": "16:00", "courseId": "NMNC511"}, {"time": "17:00", "courseId": "NMND507"}]
                    }
                }
            },
            "tust": {
                "1": {
                    "courses": [
                        {"id": "NMNC507", "code": "NMNC507", "name": "Geomechanics for Underground Space", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN2"},
                        {"id": "NMNC502", "code": "NMNC502", "name": "Computational Subsurface Ventilation and Environment", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMNC503", "code": "NMNC503", "name": "Risk and Workplace Safety Management", "credits": "3-1-0", "category": "Theory", "venue": "ME-MIN1"},
                        {"id": "NMND504", "code": "NMND504", "name": "Analysis and Design of Slopes", "credits": "3-0-0", "category": "Theory", "venue": "ME-MIN2"},
                        {"id": "NMND506", "code": "NMND506", "name": "Elements of Mining Engineering", "credits": "3-0-0", "category": "Theory", "venue": "ME-MIN2"},
                        {"id": "NMNC508", "code": "NMNC508", "name": "Geomechanics Lab", "credits": "0-0-3", "category": "Practical", "venue": "Rock Mechanic Lab"},
                        {"id": "NMNC505", "code": "NMNC505", "name": "Computational Subsurface Ventilation and Environment Lab", "credits": "0-0-3", "category": "Practical", "venue": "Mine Ventilation Lab"},
                        {"id": "NMNC506", "code": "NMNC506", "name": "Numerical Modelling Lab", "credits": "0-0-3", "category": "Practical", "venue": "CAMPAD Lab"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NMNC508"}, {"time": "10:00", "courseId": "NMNC508"}, {"time": "11:00", "courseId": "NMNC508"}, {"time": "14:00", "courseId": "NMNC507"}, {"time": "15:00", "courseId": "NMNC502"}, {"time": "16:00", "courseId": "NMNC503"}, {"time": "18:00", "courseId": "NMND506"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NMNC502"}, {"time": "15:00", "courseId": "NMNC503"}, {"time": "16:00", "courseId": "NMNC507"}, {"time": "17:00", "courseId": "NMND504"}, {"time": "18:00", "courseId": "NMND506"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NMNC503"}, {"time": "15:00", "courseId": "NMNC507"}, {"time": "17:00", "courseId": "NMND504"}, {"time": "18:00", "courseId": "NMND506"}],
                        "Thursday": [{"time": "09:00", "courseId": "NMNC505"}, {"time": "10:00", "courseId": "NMNC505"}, {"time": "11:00", "courseId": "NMNC505"}, {"time": "15:00", "courseId": "NMNC507"}, {"time": "16:00", "courseId": "NMNC502"}, {"time": "17:00", "courseId": "NMND504"}],
                        "Friday": [{"time": "09:00", "courseId": "NMNC506"}, {"time": "10:00", "courseId": "NMNC506"}, {"time": "11:00", "courseId": "NMNC506"}, {"time": "15:00", "courseId": "NMNC502"}, {"time": "16:00", "courseId": "NMNC503"}]
                    }
                }
            }
        },
        "jrf": {
            "me": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Petroleum Engineering": {
        "b.tech": {
            "pe": {
                "1": {
                    "courses": [
                        {"id": "NPEC101", "code": "NPEC101", "name": "Elements of Reservoir Engineering", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPEC102", "code": "NPEC102", "name": "Reservoir Engineering Lab", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NGLE101", "code": "NGLE101", "name": "Introduction to Earth Science", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NPEC101"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NPEC101"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NPEC101"}, {"time": "15:00", "courseId": "NGLE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NPEC102"}, {"time": "09:00", "courseId": "NPEC102"}, {"time": "14:00", "courseId": "NGLE101"}],
                        "Friday": [{"time": "14:00", "courseId": "NGLE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NPEC201", "code": "NPEC201", "name": "Drilling Technology - I", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NPEC202", "code": "NPEC202", "name": "Geoscience for Petroleum Engineers", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NPEC203", "code": "NPEC203", "name": "Petroleum Formation Evaluation", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NPEC204", "code": "NPEC204", "name": "Petroleum Product Testing Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NPEC205", "code": "NPEC205", "name": "Drilling Fluid and Cementing Laboratory", "credits": "0-0-2", "category": "Practical"},
                        {"id": "NPEE201", "code": "NPEE201", "name": "Health, Safety and Environment in Petroleum Industry", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPEA201", "code": "NPEA201", "name": "AI/ML for Petroleum Engineering", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NPEC202"}, {"time": "10:00", "courseId": "NPEC201"}, {"time": "11:00", "courseId": "NPEC203"}, {"time": "12:00", "courseId": "NPEE201"}, {"time": "16:00", "courseId": "NPEC204"}, {"time": "17:00", "courseId": "NPEC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NPEC203"}, {"time": "10:00", "courseId": "NPEC201"}, {"time": "11:00", "courseId": "NPEC202"}, {"time": "12:00", "courseId": "NPEE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NPEA201"}, {"time": "10:00", "courseId": "NPEC202"}, {"time": "11:00", "courseId": "NPEC201"}, {"time": "12:00", "courseId": "NPEE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NPEA201"}, {"time": "09:00", "courseId": "NPEC202"}, {"time": "10:00", "courseId": "NPEC203"}, {"time": "16:00", "courseId": "NPEC205"}, {"time": "17:00", "courseId": "NPEC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NPEA201"}, {"time": "09:00", "courseId": "NPEC203"}, {"time": "10:00", "courseId": "NPEC201"}]
                    }
                }
            }
        },
        "m.tech": {
            "pe": {
                "1": {
                    "courses": [
                        {"id": "NPEC501", "code": "NPEC501", "name": "Advanced Production Technologies", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NPEC502", "code": "NPEC502", "name": "Advanced Well Testing", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NPEC503", "code": "NPEC503", "name": "Formation Evaluation and Production Logging", "credits": "3-1-0", "category": "Theory"},
                        {"id": "NPED502", "code": "NPED502", "name": "Fluid Flow Through Porous Media", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPED503", "code": "NPED503", "name": "Introduction to Python and Petroleum Data Analysis", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPEC504", "code": "NPEC504", "name": "Reservoir Characterization", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NPEC505", "code": "NPEC505", "name": "Term paper/Mini Project", "credits": "0-0-3", "category": "Practical"},
                        {"id": "NPEC506", "code": "NPEC506", "name": "Production Logging Practical", "credits": "0-0-3", "category": "Practical"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NPEC504"}, {"time": "10:00", "courseId": "NPEC504"}, {"time": "11:00", "courseId": "NPEC504"}, {"time": "14:00", "courseId": "NPEC501"}, {"time": "15:00", "courseId": "NPEC502"}, {"time": "16:00", "courseId": "NPEC503"}, {"time": "17:00", "courseId": "NPED502"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NPEC502"}, {"time": "15:00", "courseId": "NPEC503"}, {"time": "16:00", "courseId": "NPEC501"}, {"time": "17:00", "courseId": "NPED502"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NPEC503"}, {"time": "15:00", "courseId": "NPEC501"}, {"time": "16:00", "courseId": "NPED503"}, {"time": "17:00", "courseId": "NPED502"}],
                        "Thursday": [{"time": "09:00", "courseId": "NPEC505"}, {"time": "10:00", "courseId": "NPEC505"}, {"time": "11:00", "courseId": "NPEC505"}, {"time": "15:00", "courseId": "NPEC501"}, {"time": "16:00", "courseId": "NPEC502"}, {"time": "17:00", "courseId": "NPED503"}],
                        "Friday": [{"time": "09:00", "courseId": "NPEC506"}, {"time": "10:00", "courseId": "NPEC506"}, {"time": "11:00", "courseId": "NPEC506"}, {"time": "15:00", "courseId": "NPEC502"}, {"time": "16:00", "courseId": "NPEC503"}, {"time": "17:00", "courseId": "NPED503"}]
                    }
                }
            }
        },
        "jrf": {
            "pe": {
                "1": {
                    "courses": [
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Thursday": [],
                        "Friday": []
                    }
                }
            }
        }
    },
    "Physics": {
        "b.tech": {
            "ep": {
                "1": {
                    "courses": [
                        {"id": "NCSE101", "code": "NCSE101", "name": "Fundamental of Data Structures", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPHC101", "code": "NPHC101", "name": "Wave and Acoustics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NPHC102", "code": "NPHC102", "name": "Wave and Acoustics Lab", "credits": "0-0-2", "category": "Practical", "venue": "UG Lab-1"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "14:00", "courseId": "NPHC101"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NPHC101"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NPHC101"}, {"time": "15:00", "courseId": "NCSE101"}],
                        "Thursday": [{"time": "08:00", "courseId": "NPHC102"}, {"time": "09:00", "courseId": "NPHC102"}, {"time": "14:00", "courseId": "NCSE101"}],
                        "Friday": [{"time": "14:00", "courseId": "NCSE101"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NPHC201", "code": "NPHC201", "name": "Classical Mechanics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C20"},
                        {"id": "NPHC202", "code": "NPHC202", "name": "Mathematical Physics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C20"},
                        {"id": "NPHC203", "code": "NPHC203", "name": "Electricity and Magnetism", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C20"},
                        {"id": "NPHC204", "code": "NPHC204", "name": "Electricity and Magnetism Laboratory", "credits": "0-0-2", "category": "Practical", "venue": "UG Lab-1"},
                        {"id": "NPHC205", "code": "NPHC205", "name": "Mechanics Laboratory", "credits": "0-0-2", "category": "Practical", "venue": "UG Lab-1"},
                        {"id": "NMCE201", "code": "NMCE201", "name": "Basics on Probability and Statistics", "credits": "3-0-0", "category": "Theory"},
                        {"id": "NMCA201", "code": "NMCA201", "name": "Discrete Mathematics", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NPHC202"}, {"time": "10:00", "courseId": "NPHC201"}, {"time": "11:00", "courseId": "NPHC203"}, {"time": "12:00", "courseId": "NMCE201"}, {"time": "16:00", "courseId": "NPHC204"}, {"time": "17:00", "courseId": "NPHC204"}],
                        "Tuesday": [{"time": "09:00", "courseId": "NPHC203"}, {"time": "10:00", "courseId": "NPHC201"}, {"time": "11:00", "courseId": "NPHC202"}, {"time": "12:00", "courseId": "NMCE201"}],
                        "Wednesday": [{"time": "09:00", "courseId": "NMCA201"}, {"time": "10:00", "courseId": "NPHC202"}, {"time": "11:00", "courseId": "NPHC201"}, {"time": "12:00", "courseId": "NMCE201"}],
                        "Thursday": [{"time": "08:00", "courseId": "NMCA201"}, {"time": "09:00", "courseId": "NPHC202"}, {"time": "10:00", "courseId": "NPHC203"}, {"time": "16:00", "courseId": "NPHC205"}, {"time": "17:00", "courseId": "NPHC205"}],
                        "Friday": [{"time": "08:00", "courseId": "NMCA201"}, {"time": "09:00", "courseId": "NPHC203"}, {"time": "10:00", "courseId": "NPHC201"}]
                    }
                }
            }
        },
        "m.sc": {
            "phy": {
                "1": {
                    "courses": [
                        {"id": "NPHC501", "code": "NPHC501", "name": "Classical Mechanics and Special Theory of Relativity", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC502", "code": "NPHC502", "name": "Methods of Mathematical Physics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC503", "code": "NPHC503", "name": "Quantum Mechanics-I", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC504", "code": "NPHC504", "name": "Electronics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC505", "code": "NPHC505", "name": "Numerical Methods and Computer Programming", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC506", "code": "NPHC506", "name": "Experimental Physics I", "credits": "0-0-3", "category": "Practical", "venue": "PG Lab-1"},
                        {"id": "NPHC507", "code": "NPHC507", "name": "Experimental Physics II", "credits": "0-0-3", "category": "Practical", "venue": "PG Lab-1"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "09:00", "courseId": "NPHC506"}, {"time": "10:00", "courseId": "NPHC506"}, {"time": "11:00", "courseId": "NPHC506"}, {"time": "15:00", "courseId": "NPHC501"}, {"time": "16:00", "courseId": "NPHC502"}, {"time": "17:00", "courseId": "NPHC503"}],
                        "Tuesday": [{"time": "14:00", "courseId": "NPHC502"}, {"time": "15:00", "courseId": "NPHC501"}, {"time": "16:00", "courseId": "NPHC505"}, {"time": "17:00", "courseId": "NPHC503"}],
                        "Wednesday": [{"time": "14:00", "courseId": "NPHC503"}, {"time": "15:00", "courseId": "NPHC504"}, {"time": "16:00", "courseId": "NPHC505"}, {"time": "17:00", "courseId": "NPHC501"}],
                        "Thursday": [{"time": "09:00", "courseId": "NPHC507"}, {"time": "10:00", "courseId": "NPHC507"}, {"time": "11:00", "courseId": "NPHC507"}, {"time": "15:00", "courseId": "NPHC504"}, {"time": "16:00", "courseId": "NPHC502"}, {"time": "17:00", "courseId": "NPHC501"}],
                        "Friday": [{"time": "14:00", "courseId": "NPHC504"}, {"time": "15:00", "courseId": "NPHC505"}, {"time": "16:00", "courseId": "NPHC503"}, {"time": "17:00", "courseId": "NPHC502"}]
                    }
                },
                "3": {
                    "courses": [
                        {"id": "NPHC514", "code": "NPHC514", "name": "Statistical Mechanics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC515", "code": "NPHC515", "name": "Atomic and Molecular Physics", "credits": "3-1-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHC595", "code": "NPHC595", "name": "Research Methodology", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHD511", "code": "NPHD511", "name": "Plasma Physics: Fundamentals and Applications", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHD510", "code": "NPHD510", "name": "Quantum Computation and Information", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHD523", "code": "NPHD523", "name": "Characterization Techniques", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C20"},
                        {"id": "NPHC516", "code": "NPHC516", "name": "Experimental Physics V", "credits": "0-0-3", "category": "Practical", "venue": "PG Lab-1"},
                        {"id": "NPHC517", "code": "NPHC517", "name": "Experimental Physics VI", "credits": "0-0-3", "category": "Practical", "venue": "PG Lab-1"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NPHD511"}, {"time": "09:00", "courseId": "NPHC595"}, {"time": "10:00", "courseId": "NPHC514"}, {"time": "11:00", "courseId": "NPHC515"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NPHD511"}, {"time": "09:00", "courseId": "NPHC595"}, {"time": "10:00", "courseId": "NPHC515"}, {"time": "11:00", "courseId": "NPHC514"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NPHD510"}, {"time": "09:00", "courseId": "NPHC595"}, {"time": "10:00", "courseId": "NPHC514"}, {"time": "11:00", "courseId": "NPHC515"}],
                        "Thursday": [{"time": "08:00", "courseId": "NPHD510"}, {"time": "09:00", "courseId": "NPHD511"}, {"time": "11:00", "courseId": "NPHC515"}, {"time": "15:00", "courseId": "NPHC516"}, {"time": "16:00", "courseId": "NPHC516"}, {"time": "17:00", "courseId": "NPHC516"}],
                        "Friday": [{"time": "08:00", "courseId": "NPHD510"}, {"time": "10:00", "courseId": "NPHC515"}, {"time": "11:00", "courseId": "NPHC514"}, {"time": "15:00", "courseId": "NPHC517"}, {"time": "16:00", "courseId": "NPHC517"}, {"time": "17:00", "courseId": "NPHC517"}]
                    }
                }
            }
        },
        "jrf": {
            "phy": {
                "1": {
                    "courses": [
                        {"id": "NPHD508", "code": "NPHD508", "name": "Advanced Condensed Matter Physics", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C19"},
                        {"id": "NPHD521", "code": "NPHD521", "name": "Optoelectronics Materials and Devices", "credits": "3-0-0", "category": "Theory", "venue": "LC-II-C15"},
                        {"id": "NHSI500", "code": "NHSI500", "name": "Research and Technical Communication", "credits": "3-0-0", "category": "Theory"}
                    ],
                    "schedule": {
                        "Monday": [{"time": "08:00", "courseId": "NHSI500"}, {"time": "10:00", "courseId": "NPHD521"}],
                        "Tuesday": [{"time": "08:00", "courseId": "NHSI500"}],
                        "Wednesday": [{"time": "08:00", "courseId": "NHSI500"}, {"time": "10:00", "courseId": "NPHD521"}, {"time": "12:00", "courseId": "NPHD508"}],
                        "Thursday": [{"time": "12:00", "courseId": "NPHD508"}],
                        "Friday": [{"time": "10:00", "courseId": "NPHD521"}, {"time": "12:00", "courseId": "NPHD508"}]
                    }
                }
            }
        }
    }
  }
};

export default timetableData;
