import DashboardLayout from '@/layout/DashboardLayout'
import UserLayout from '@/layout/UserLayout'
import React, { useEffect, useState } from 'react'
import styles from './styles.module.css'
import { BASE_URL, clientServer } from '@/config'
import { useDispatch, useSelector } from 'react-redux'
import { getAboutUser } from '@/config/redux/action/authAction'
import { getAllPosts } from '@/config/redux/action/postAction'

export default function ProfilePage() {

    const dispatch = useDispatch();
    const authState = useSelector((state) => state.auth);
    const postReducer = useSelector((state) => state.posts);
    const [userProfile, setUserProfile] = useState({});
    const [userPosts, setUserPosts] = useState([]);
    const [modalType, setModalType] = useState(null);
    const [workData, setWorkData] = useState({company: "", position: "", years: ""});
    const [educationData, setEducationData] = useState({institution: "", degree: "", fieldOfStudy: ""})

    const handleWorkDataChange = (e) => {
        const {name, value} = e.target;
        setWorkData({ ...workData, [name]: value})
    }

    const handleEducationDataChange = (e) => {
        const {name, value} = e.target;
        setEducationData({ ...educationData, [name]: value})
    }

    useEffect(() => {
        dispatch(getAboutUser({token: localStorage.getItem("token")}));
        dispatch(getAllPosts());
    }, []);

    useEffect(() => {

        if(authState.user !== undefined) {
            setUserProfile(authState.user)
            let post = postReducer.posts.filter((post) => {
                return post.userId.username === authState.user.userId.username
            })
            setUserPosts(post, authState.user.userId.username);
        }

    }, [authState.user, postReducer.posts]);

    const updateProfilePicture = async (file) => {
        const formData = new FormData();
        formData.append('profile_picture', file);
        formData.append('token', localStorage.getItem("token"));

        const response = await clientServer.post('/update_profile_picture', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        dispatch(getAboutUser({token: localStorage.getItem("token")}));
    }

    const updateProfileData = async () => {
        const request = await clientServer.post('/user_update', {
            token: localStorage.getItem("token"),
            name: userProfile.userId.name,
        });

        const response = await clientServer.put('/update_profile_data', {
            token: localStorage.getItem("token"),
            bio: userProfile.bio,
            pastWork: userProfile.pastWork,
            currentPost: userProfile.currentPost,
            education: userProfile.education,
        });

        dispatch(getAboutUser({token: localStorage.getItem("token")}));
    }

  return (
    <UserLayout>
        <DashboardLayout>
            {authState.user && userProfile.userId &&
                <div className={styles.container}>
                    <div className={styles.backDropContainer}>
                        <label htmlFor='profilePictureUpload' className={styles.backDrop_overlay}>
                            <p>
                                Edit
                            </p>
                            <input onChange={(e) => {
                                updateProfilePicture(e.target.files[0])
                            }} hidden type="file" id='profilePictureUpload'/>
                        </label>
                        <img className={styles.backDrop} src={`${BASE_URL}/${userProfile.userId.profilePicture}`} alt="backDrop" />
                    </div>

                    <div className={styles.profileContainer_details}>

                        <div style={{display: 'flex', gap: '0.7rem'}}>

                            <div style={{flex: '0.8'}}>

                                <div style={{display: 'flex', width: 'fit-content', gap: '1.2rem', alignItems: 'center'}}>
                                    <input className={styles.nameEdit} type="text" value={userProfile.userId.name} onChange={(e) => {
                                        setUserProfile({...userProfile, userId: {...userProfile.userId, name: e.target.value}})
                                    }} />
                                    <p style={{color: 'grey'}}>@{userProfile.userId.username}</p>
                                </div>


                                <div>
                                    <textarea
                                        value={userProfile.bio}
                                        onChange={(e) => {
                                            setUserProfile({...userProfile, bio: e.target.value})
                                        }}
                                        rows={Math.max(3, Math.ceil(userProfile.bio.length /80))}
                                        style={{width: '85%'}}
                                    />
                                </div>

                            </div>

                            <div style={{flex: '0.2'}}>
                                <h3 className={styles.activity}>Recent Activity</h3>
                                {userPosts.map((post) => {
                                    return (
                                        <div key={post._id} className={styles.postCard}>
                                            <div className={styles.card}>
                                                <div className={styles.card_profileContainer}>
                                                    {post.media !== "" ? <img src={`${BASE_URL}/${post.media}`} alt="profile" /> : <div style={{height: '3.4rem', width: '3.4rem'}}></div>}
                                                </div>
                                                <p>{post.body}</p>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>

                        </div>

                    </div>

                    <div className={styles.workHistory}>
                        <h3 className={styles.sectionTitle}>Work History</h3>
                        <div className={styles.workHistoryContainer}>
                            {userProfile.pastWork.filter(work => work.company || work.position || work.years).map((work, index) => (
                                <div key={index} className={styles.workHistoryCard}>
                                    {work.company && (
                                        <p><strong>Company Name:</strong> {work.company} </p>
                                    )}
                                    {work.position && (
                                        <p><strong> Your Position:</strong> {work.position} </p>
                                    )}
                                    {work.years && (
                                        <p><strong>Years:</strong> {work.years} </p>
                                    )}
                                </div>
                            ))}

                            <button className={styles.addWorkBtn} onClick={() => setModalType("work")}>
                                ➕ Add Work
                            </button>
                        </div>
                    </div>


                    <div className={styles.educationHistory}>
                        <h3 className={styles.sectionTitle}>🎓 Education</h3>
                        <div className={styles.educationHistoryContainer}>
                            {userProfile.education.filter(edu => edu.institution || edu.degree || edu.fieldOfStudy).map((edu, index) => (
                                <div key={index} className={styles.educationHistoryCard}>
                                    {edu.institution && (
                                        <p><strong>Institution Name:</strong> {edu.institution}</p>
                                    )}
                                    {edu.degree && (
                                        <p><strong>Degree:</strong> {edu.degree}</p>
                                    )}
                                    {edu.fieldOfStudy && (
                                        <p><strong>Field of Study:</strong> {edu.fieldOfStudy}</p>
                                    )}
                                </div>
                            ))}

                            <button className={styles.addEducationBtn} onClick={() => setModalType("education")}>
                                ➕ Add Education
                            </button>
                        </div>
                    </div>


                    {userProfile !== authState.user &&
                        <div onClick={() => {
                            updateProfileData();
                        }} className={styles.updateProfileBtn}>
                            Update Profile
                        </div>
                    }
                </div>
            }

            
            {modalType === "work" && (
                <div onClick={() => setModalType(null)} className={styles.commentsContainer}>
                    <div onClick={(e) => e.stopPropagation()} className={styles.allCommentsContainer}>
                        <input onChange={handleWorkDataChange} name='company' className={styles.inputField} type="text" placeholder="Company Name"/>
                        <input onChange={handleWorkDataChange} name='position' className={styles.inputField} type="text" placeholder="Your position"/>
                        <input onChange={handleWorkDataChange} name='years' className={styles.inputField} type="text" placeholder="Enter years you worked"/>
                        <div onClick={() => {
                            setUserProfile({ ...userProfile, pastWork: [...userProfile.pastWork, workData] });
                            setModalType(null);
                        }} className={styles.updateProfileBtn}>Add Work</div>
                    </div>
                </div>
            )}

            {modalType === "education" && (
                <div onClick={() => setModalType(null)} className={styles.commentsContainer}>
                    <div onClick={(e) => e.stopPropagation()} className={styles.allCommentsContainer}>
                        <input onChange={handleEducationDataChange} name='institution' className={styles.inputField} type="text" placeholder="Institution Name"/>
                        <input onChange={handleEducationDataChange} name='degree' className={styles.inputField} type="text" placeholder="Degree"/>
                        <input onChange={handleEducationDataChange} name='fieldOfStudy' className={styles.inputField} type="text" placeholder="Field of Study"/>
                        <div onClick={() => {
                            setUserProfile({ ...userProfile, education: [...userProfile.education, educationData] });
                            setModalType(null);
                        }} className={styles.updateProfileBtn}>Add Education</div>
                    </div>
                </div>
            )}

        </DashboardLayout>
    </UserLayout>
  )
}
