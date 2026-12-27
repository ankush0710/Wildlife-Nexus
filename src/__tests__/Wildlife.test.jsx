import axios from "axios";
import { FetchWildlifeData } from "../redux/action/action";
import {
  FETCH_WILDLIFE_REQUEST,
  FETCH_WILDLIFE_DATA,
} from "../redux/action/actionType";
import { vi } from "vitest";

vi.mock("axios");

describe("FetchWildlifeData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("dispatches request and success with wildlife payload", async () => {
    const tempData = [
      {
        id: 1,
        name: "African Elephant",
        species: "Loxodonta africana",
        habitat: "Savanna",
        diet: "Herbivore",
        status: "Vulnerable",
        lifespan: 60,
        weight: 6000,
        height: 3.2,
        speed: 40,
        imageUrl: "https://example.com/elephant.jpg",
      },
    ];

    axios.get.mockResolvedValue({ data: tempData });
    const dispatch = vi.fn();

    await FetchWildlifeData()(dispatch);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({ type: FETCH_WILDLIFE_REQUEST });
    expect(dispatch).toHaveBeenCalledWith({
      type: FETCH_WILDLIFE_DATA,
      payload: tempData,
    });
  });
});
