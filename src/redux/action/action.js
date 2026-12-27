import {
  FETCH_PROGRAM_REQUEST,
  FETCH_PROGRAM_DATA,
  FETCH_PROGRAM_FAILURE,
  FETCH_BLOG_REQUEST,
  FETCH_BLOG_DATA,
  FETCH_BLOG_FAILURE,
  FETCH_WILDLIFE_REQUEST,
  FETCH_WILDLIFE_DATA,
  FETCH_WILDLIFE_FAILURE,
  FETCH_GOV_PROGRAM_REQUEST,
  FETCH_GOV_PROGRAM_DATA,
  FETCH_GOV_PROGRAM_FAILURE,
  FETCH_TEAM_REQUEST,
  FETCH_TEAM_DATA,
  FETCH_TEAM_FAILURE,
} from "./actionType";
import axios from "axios";

function createFetchThunk({
  url,
  stateKey,
  label,
  requestType,
  successType,
  failureType,
}) {
  return ({ force = false } = {}) => {
    return async (dispatch, getState) => {
      const state = typeof getState === "function" ? getState() : undefined;
      if (!force && state?.fetched?.[stateKey]) {
        return;
      }

      dispatch({ type: requestType });

      try {
        const response = await axios.get(url);
        dispatch({
          type: successType,
          payload: Array.isArray(response.data) ? response.data : [],
        });
      } catch (error) {
        console.error(`${label} error:`, error);
        dispatch({
          type: failureType,
          payload:
            error?.response?.data?.message ||
            error?.message ||
            `Failed to load ${label}. Please try again.`,
        });
      }
    };
  };
}

export const FetchProgramData = createFetchThunk({
  url: "https://sheet2api.com/v1/FQT6wK8QRCyE/program",
  stateKey: "ProgramData",
  label: "program data",
  requestType: FETCH_PROGRAM_REQUEST,
  successType: FETCH_PROGRAM_DATA,
  failureType: FETCH_PROGRAM_FAILURE,
});

export const FetchBlogData = createFetchThunk({
  url: "https://sheet2api.com/v1/FQT6wK8QRCyE/blog",
  stateKey: "BlogData",
  label: "blog data",
  requestType: FETCH_BLOG_REQUEST,
  successType: FETCH_BLOG_DATA,
  failureType: FETCH_BLOG_FAILURE,
});

export const FetchWildlifeData = createFetchThunk({
  url: "https://sheet2api.com/v1/LZ3hk9ALR3i2/animal",
  stateKey: "WildlifeData",
  label: "wildlife data",
  requestType: FETCH_WILDLIFE_REQUEST,
  successType: FETCH_WILDLIFE_DATA,
  failureType: FETCH_WILDLIFE_FAILURE,
});

export const FetchGovProgramData = createFetchThunk({
  url: "https://sheet2api.com/v1/LZ3hk9ALR3i2/goverment_initiatives",
  stateKey: "GovProgram",
  label: "government initiatives",
  requestType: FETCH_GOV_PROGRAM_REQUEST,
  successType: FETCH_GOV_PROGRAM_DATA,
  failureType: FETCH_GOV_PROGRAM_FAILURE,
});

export const FetchTeamData = createFetchThunk({
  url: "https://sheet2api.com/v1/eylLY7TSQE2G/teamates",
  stateKey: "TeamData",
  label: "team data",
  requestType: FETCH_TEAM_REQUEST,
  successType: FETCH_TEAM_DATA,
  failureType: FETCH_TEAM_FAILURE,
});
