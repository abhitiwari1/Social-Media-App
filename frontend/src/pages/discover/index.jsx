import React, { useEffect } from 'react';
import UserLayout from '@/layout/UserLayout';
import DashboardLayout from '@/layout/DashboardLayout';
import { useDispatch, useSelector } from 'react-redux';
import { getAllUsers } from '@/config/redux/action/authAction';
import Styles from './styles.module.css';
import { BASE_URL } from '@/config';
import { useRouter } from 'next/router';

function DiscoverPage() {

  const authState = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    if(!authState.all_profiles_fetched){
      dispatch(getAllUsers())
    }
  }, [])
  return (
    <UserLayout>
        <DashboardLayout>
            <div>
                <h1>Discover</h1>
                <div className={Styles.allUserProfile}>
                  {authState.all_profiles_fetched && authState.all_users.map((user) => (
                    <div onClick={() => {
                      router.push(`/view_profile/${user.userId.username}`)
                    }} key={user._id} className={Styles.userCard}>
                      <img className={Styles.userCard_image} src={`${BASE_URL}/${user.userId.profilePicture}`} alt="Profile" />

                      <div>
                        <h2>{user.userId.name}</h2>
                        <p>@{user.userId.username}</p>
                      </div>
                    </div>
                  ))}
                </div>
            </div>
        </DashboardLayout>
    </UserLayout>
  )
}

export default DiscoverPage