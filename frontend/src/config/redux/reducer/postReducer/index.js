import { createSlice } from "@reduxjs/toolkit";
import { getAllComments, getAllPosts, incrementPostLike } from "../../action/postAction";

const initialState = {
  posts: [],
  isError: false,
  postFetched: false,
  isLoading: false,
  message: "",
  comments: [],
  postId: "",
};

const postSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    reset: () => initialState,
    resetPostId: (state) => {
      state.postId = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllPosts.pending, (state) => {
        state.message = "Fetching all the posts...";
        state.isLoading = true;
      })
      .addCase(getAllPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.postFetched = true;
        state.posts = action.payload?.posts
          ? [...action.payload.posts].reverse()
          : [];
        state.message = action.payload?.message || "All posts are fetched";
      })
      .addCase(getAllPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message =
          action.payload?.message ||
          action.error?.message ||
          "Posts fetching failed";
      })
      .addCase(incrementPostLike.fulfilled, (state, action) => {
        const { post_id, likesCount } = action.payload;
        const post = state.posts.find(p => p._id === post_id);
        if (post) {
          post.likesCount = likesCount;
        }
      })
      .addCase(getAllComments.fulfilled, (state, action) => {
        state.comments = action.payload.comments;
        state.postId = action.payload.post_id;
      })
  },
});

export const { reset, resetPostId } = postSlice.actions;
export default postSlice.reducer;
