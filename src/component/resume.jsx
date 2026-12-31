import React from 'react'
import { CustomBox } from '@/style/CustomBox.style'
import CustomSection from './customSection'
import { Grid } from '@mui/material'
import { education } from '@/utils/education.utils'
import { motion } from "framer-motion";
import { experience } from "@/utils/experience.utils";
const Resume = () => {
    return (

        <CustomBox className='rightside-content-wrapper' >
            <Grid container columnSpacing={2} rowSpacing={2} spacing={2}  maxWidth={'96%'} margin={'0 auto'}    >

                <Grid item size={{ xs: 12, sm: 12, lg: 12, xl: 12 }} >
                    <CustomBox mb={"2rem"} fontSize="4xl" gradientLineWidth="10%">
                        <h1 className='typography-main gradient-bar'>
                            Resume
                        </h1>
                    </CustomBox>
                </Grid>


                {/* This grid is showing my Experience start */}
               {/* This grid is showing my Experience start */}

                <Grid item size={{ sm: 6, lg: 6, xl: 6 }}>

                    <CustomBox mb={"2rem"} fontSize="xl">
                        <h1 className="typography-main resume-subHeading-typography">
                            Work Experience
                        </h1>
                    </CustomBox>

                    {
                        experience?.map((exp, index) => {
                            return (
                                <CustomBox
                                    key={index}
                                    display="flex"
                                    flexDirection="column"
                                    paddingInline="1rem"
                                    paddingBlock="1rem"
                                    backgroundColor="rgba(26, 26, 46, 0.6)"
                                    backdropFilter="blur(12px)"
                                    border="1px solid rgba(74, 74, 138, 0.3)"
                                    borderRadius="8px"
                                    mb="1.5rem"
                                    className="experience-wrapper"
                                >
                                    <h2 className="job-title-typography">
                                        {exp?.jobTitle}
                                    </h2>

                                    <CustomBox
                                        display="flex"
                                        justifyContent="space-between"
                                        mb="0.8rem"
                                        marginTop="0.8rem"
                                    >
                                        <h3 className="company-name-typography">
                                            {exp?.companyName}
                                        </h3>

                                        <h3 className="company-duration-typography">
                                            {exp?.jobDuration}
                                        </h3>
                                    </CustomBox>

                                    <p className="role-details-typography">
                                        {exp?.roleDetails}
                                    </p>

                                </CustomBox>
                            )
                        })
                    }

                </Grid>

                {/* This grid is showing my Experience end */}
                {/* This grid is showing my Experience end */}

                {/* This grid is showing my Education start */}
                <Grid item size={{ sm: 6, lg: 6, xl: 6 }}>
                  
                        <CustomBox mb={"2rem"} fontSize="xl">
                            <h1 className='typography-main resume-subHeading-typography'>
                                Education
                            </h1>
                        </CustomBox>
                        {
                            education?.map((education, index) => {
                                return (
                                    <CustomBox
                                        key={index}
                                        display="flex"
                                        flexDirection="column"
                                        // alignItems="start"
                                        paddingInline="1rem"
                                        paddingBlock="1rem"
                                        backgroundColor='rgba(26, 26, 46, 0.6)'
                                        backdropFilter='blur(12px)'
                                        border='1px solid rgba(74, 74, 138, 0.3)'
                                        padding='20px'
                                        borderRadius='8px'
                                        mb="1.5rem"
                                        className='education-wrapper'

                                    >
                                        <h2 className='course-name-typography'>
                                            {
                                                education?.courseName
                                            }

                                        </h2>
                                        <CustomBox
                                            display="flex"
                                            justifyContent="space-between"
                                            mb="0.8rem"
                                            marginTop="0.8rem"
                                        >
                                            <h2 className='institution-name-typography'>
                                                {
                                                    education?.instituionName
                                                }
                                            </h2>
                                            <h3 className='course-duration-typography'>
                                                {
                                                    education?.courseDuration
                                                }
                                            </h3>
                                        </CustomBox>
                                        <p className='specilization-details-typography'>
                                            {
                                                education?.specilization
                                            }
                                        </p>
                                    </CustomBox>
                                )
                            })
                        }
                    {/* </motion.div> */}
                </Grid>
                {/* This grid is showing my Education end */}

            </Grid>
        </CustomBox>
    )
}

export default Resume