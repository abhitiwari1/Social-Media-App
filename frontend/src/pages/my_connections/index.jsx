import React, { useEffect } from 'react';
import UserLayout from '@/layout/UserLayout';
import DashboardLayout from '@/layout/DashboardLayout';
import styles from './styles.module.css'
import { useDispatch, useSelector } from 'react-redux';
import { AcceptConnection, getMyConnectionRequests } from '@/config/redux/action/authAction';
import { BASE_URL } from '@/config';
import { useRouter } from 'next/router';

function MyConnectionsPage() {

  const dispatch = useDispatch();
  const router = useRouter();
  const authState = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getMyConnectionRequests({token: localStorage.getItem("token")}));
  }, []);

  useEffect(() => {
    if(authState.connectionRequest && authState.connectionRequest.length > 0){
      console.log(authState.connectionRequest)
    }

  }, [authState.connectionRequest])


  return (
    <UserLayout>
        <DashboardLayout>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                <h1>My Connections</h1>
                {authState.connectionRequest.length === 0 && <h4 style={{ marginTop: '1rem'}}>No Connection Requests Pending</h4>}

                {authState.connectionRequest.length !== 0 && authState.connectionRequest.filter((connection) => connection.status_accepted === null).map((user, index) => {
                  return (
                    <div onClick={() => {
                      router.push(`/view_profile/${user.userId.username}`)
                    }} key={index} className={styles.userCard}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '1.2rem'}}>
                        <div className={styles.profilePicture}>
                          <img src={`${BASE_URL}/${user.userId.profilePicture}`} alt="" />
                        </div>
                        <div className={styles.userInfo}>
                          <h2>{user.userId.name}</h2>
                          <p>{user.userId.username}</p>
                        </div>
                        <button onClick={(e) => {
                          e.stopPropagation();
                          dispatch(AcceptConnection({
                            requestId: user._id,
                            token: localStorage.getItem("token"),
                            action: "accept"
                          }));
                        }} className={styles.connectedBtn}>Accept</button>
                      </div>
                    </div>
                  )
                })}

                <h4>My Network</h4>
                {authState.connectionRequest.filter((connection) => connection.status_accepted !== null).map((user, index) => {
                  return (
                    <div onClick={() => {
                      router.push(`/view_profile/${user.userId.username}`)
                    }} key={index} className={styles.userCard}>
                      <div style={{display: 'flex', alignItems: 'center', gap: '1.2rem'}}>
                        <div className={styles.profilePicture}>
                          <img src={`${BASE_URL}/${user.userId.profilePicture}`} alt="" />
                        </div>
                        <div className={styles.userInfo}>
                          <h2>{user.userId.name}</h2>
                          <p>{user.userId.username}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>
        </DashboardLayout>
    </UserLayout>
  )
}

export default MyConnectionsPage
