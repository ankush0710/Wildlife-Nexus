import axios from "axios";
import { FetchBlogData } from "../redux/action/action";
import {
  FETCH_BLOG_REQUEST,
  FETCH_BLOG_DATA,
  FETCH_BLOG_FAILURE,
} from "../redux/action/actionType";
import { vi } from "vitest";

vi.mock("axios");

describe("FetchBlogData", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("dispatches request and success with blog payload", async () => {
    const tempData = [
      {
        id: 1,
        blogTitle: "The Wildlife Conservation Society Blog",
        websiteUrl: "www.wcs.org/blog",
        description:
          "Provides insights on wildlife conservation, focusing on endangered species and biodiversity efforts worldwide.",
        author: "Wildlife Conservation Society",
        lastupdate: "Dec-24",
        focusArea: "Endangered Species, Conservation",
        facebook: "https://www.facebook.com/?hl=en",
        twitter: "https://x.com/",
        instagram: "https://www.instagram.com/?hl=en",
        linkdin: "",
        imageUrl: "https://example.com/blog.jpg",
      },
    ];

    axios.get.mockResolvedValue({ data: tempData });
    const dispatch = vi.fn();

    await FetchBlogData()(dispatch);

    expect(axios.get).toHaveBeenCalledTimes(1);
    expect(dispatch).toHaveBeenCalledWith({ type: FETCH_BLOG_REQUEST });
    expect(dispatch).toHaveBeenCalledWith({
      type: FETCH_BLOG_DATA,
      payload: tempData,
    });
  });

  it("dispatches failure when API request rejects", async () => {
    axios.get.mockRejectedValue(new Error("Network error"));
    const dispatch = vi.fn();
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await FetchBlogData({ force: true })(dispatch);

    expect(dispatch).toHaveBeenCalledWith({ type: FETCH_BLOG_REQUEST });
    expect(dispatch).toHaveBeenCalledWith({
      type: FETCH_BLOG_FAILURE,
      payload: "Network error",
    });
    errSpy.mockRestore();
  });
});
