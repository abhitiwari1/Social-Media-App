import { Router } from "express";
import {register, login, uploadProfilePicture, updateUserProfile, getUserAndProfile, updateProfileData, getAllUserProfile, downloadProfile, 
    sendConnectionRequest, getMyConnectionsRequests, whatAreMyConnections, acceptConnectionRequest,
    getUserProfileAndUserBasedOnUsername} from '../controllers/user.controller.js'
import multer from 'multer';

const router = Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/')
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    },
});

const upload = multer({storage: storage});

router.route("/update_profile_picture").post(upload.single("profile_picture"), uploadProfilePicture);
router.route("/register").post(register);
router.route("/login").post(login);
router.route("/user_update").post(updateUserProfile);           

router.route("/user/get_all_users").get(getAllUserProfile);             
router.route("/get_user_and_profile").get(getUserAndProfile);           
router.route("/update_profile_data").put(updateProfileData);    // update only profile fields

// Resume
router.route("/user/download_resume").get(downloadProfile);

// Connections
router.route("/user/send_connection_request").post(sendConnectionRequest);   // send request
router.route("/user/user_connection_request").get(getMyConnectionsRequests);  // get my requests
router.route("/user/getConnectionsRequest").get(whatAreMyConnections);     // get all connections
router.route("/user/accept_connection_request").post(acceptConnectionRequest); // accept request
router.route("/user/get_profile_based_on_username").get(getUserProfileAndUserBasedOnUsername);

export default router;