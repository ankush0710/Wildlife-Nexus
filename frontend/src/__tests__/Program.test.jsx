import axios from "axios";
import { FetchProgramData } from "../redux/action/action";
import {
  FETCH_PROGRAM_REQUEST,
  FETCH_PROGRAM_DATA,
} from "../redux/action/actionType";
import { vi } from "vitest";

vi.mock("axios");

describe("FetchProgramData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("dispatches request and success with program payload", async () => {
    const tempData = [
      {
        id: 1,
        programName: "Project Tiger",
        country: "India",
        govermentAgency: "Ministry of Environment, Forest and Climate Change",
        description: "Project Tiger was launched in 1973 to conserve Bengal tigers.",
        objectivesAndGoals: "Stabilize and increase tiger populations.",
        yearLaunched: 1973,
        currentStatus: "Ongoing, successful",
        funding: "50 million",
        duration: "Ongoing",
        targetSpecies: "Bengal Tiger, Indochinese Tiger",
        imageUrl: "https://example.com/tiger.jpg",
      },
    ];

    axios.get.mockResolvedValue({ data: tempData });
    const dispatch = vi.fn();

    await FetchProgramData()(dispatch);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({ type: FETCH_PROGRAM_REQUEST });
    expect(dispatch).toHaveBeenCalledWith({
      type: FETCH_PROGRAM_DATA,
      payload: tempData,
    });
  });

  it("skips fetching if data is already cached", async () => {
    const dispatch = vi.fn();
    const getState = () => ({ fetched: { ProgramData: true } });

    await FetchProgramData()(dispatch, getState);

    expect(axios.get).not.toHaveBeenCalled();
    expect(dispatch).not.toHaveBeenCalled();
  });
});
