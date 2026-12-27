import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FetchBlogData } from "../redux/action/action";
import blogBgImage from "../assets/blog-bg-image.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Pagination from "../Components/Pagination";
import SkeletonGrid from "../Components/SkeletonGrid";
import ErrorState from "../Components/ErrorState";
import { useResponsivePageSize } from "../hooks/useResponsivePageSize";
import { normalizeExternalUrl } from "../utils/url";

const QUOTES = [
  {
    id: 1,
    bgImage:
      "https://t4.ftcdn.net/jpg/03/48/33/01/360_F_348330128_gbGvQ1OtIlz6FW0NwJmn7QofDDxNG3lm.jpg",
    quotes:
      "We forget, in a world completely transformed by man, that what we're looking at is not necessarily the environment wildlife prefer, but the depleted remnant that wildlife is having to cope with: what it has is not necessarily what it wants.",
    author: "Isabell Tree, Wilding",
  },
  {
    id: 2,
    bgImage:
      "https://media.istockphoto.com/id/505722859/photo/deep-forest-waterfall-national-park-panoramic-view.jpg?s=612x612&w=0&k=20&c=8RcxLnoKE4ZESSJ364C-GOIOiUaD5sAFZAjkK4LwwfQ=",
    quotes:
      "The updated 2016 State of Nature report discovered that the UK has lost significantly more biodiversity over the long term than the world average. Ranked twenty-ninth lowest out of 218 countries, we are among the most nature-depleted countries in the world.",
    author: "Kedar Dhepe",
  },
  {
    id: 3,
    bgImage:
      "https://media.geeksforgeeks.org/wp-content/uploads/20230802132058/Wildlife-Sanctuary.webp",
    quotes:
      "Before we can truly understand the Animal Kingdom, we must first learn to respect all of the sentient beings that exist within it.",
    author: "Paul Oxton",
  },
];

const Blog = () => {
  const dispatch = useDispatch();
  const BlogData = useSelector((state) => state.BlogData);
  const isLoading = useSelector((state) => state.loading?.BlogData);
  const error = useSelector((state) => state.errors?.BlogData);
  const cardPerPage = useResponsivePageSize({ base: 3, md: 2, lg: 3 });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(FetchBlogData());
  }, [dispatch]);

  const TotalPage = Math.ceil(BlogData.length / cardPerPage);
  const safePage = TotalPage > 0 ? Math.min(currentPage, TotalPage) : 1;

  const currentCard = useMemo(() => {
    const lastIndex = safePage * cardPerPage;
    const startIndex = lastIndex - cardPerPage;
    return BlogData.slice(startIndex, lastIndex);
  }, [safePage, cardPerPage, BlogData]);

  if (isLoading && BlogData.length === 0) {
    return <SkeletonGrid count={cardPerPage} />;
  }

  if (error && BlogData.length === 0) {
    return (
      <ErrorState
        message={error}
        onRetry={() => dispatch(FetchBlogData({ force: true }))}
      />
    );
  }

  return (
    <>
      {/* Hero section */}
      <section aria-label="Blogs banner">
        <div className="w-full min-h-[100vh]">
          <div
            style={{ backgroundImage: `url('${blogBgImage}')` }}
            className="absolute top-0 w-full min-h-screen z-0 overflow-hidden bg-no-repeat bg-cover bg-center flex items-center justify-center"
          >
            <div className="bg-black absolute inset-0 opacity-50" />
            <div className="absolute z-10 inset-0 top-1/2 space-y-4">
              <h1 className="text-4xl text-center text-[#44A194] font-heading font-bold md:text-7xl">
                Blogs
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* Top quote */}
      <section aria-label="Featured quote">
        <div className="mb-10 border-t border-b border-gray-500 py-3 mx-10">
          <p className="text-[#C44A3A] text-lg font-semibold leading-relaxed text-center md:text-2xl">
            <FontAwesomeIcon
              icon="fa-solid fa-quote-left"
              className="me-2 mb-2 text-blue-500 text-lg"
            />
            Respect Earth, Respect life.
            <FontAwesomeIcon
              icon="fa-solid fa-quote-right"
              className="ms-2 mb-2 text-blue-500 text-lg"
            />
          </p>
        </div>
      </section>

      {/* Blog cards */}
      <section aria-label="Blog articles">
        <div className="mx-3 my-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:justify-items-center lg:mx-20">
          {currentCard.map((data) => {
            const websiteUrl = normalizeExternalUrl(data.websiteUrl);
            const socialLinks = [
              { key: "facebook", icon: "fa-brands fa-facebook", url: normalizeExternalUrl(data.facebook), color: "text-blue-500 hover:text-blue-800" },
              { key: "twitter", icon: "fa-brands fa-twitter", url: normalizeExternalUrl(data.twitter), color: "text-blue-500 hover:text-blue-800" },
              { key: "instagram", icon: "fa-brands fa-instagram", url: normalizeExternalUrl(data.instagram), color: "text-red-500 hover:text-red-800" },
              { key: "linkedin", icon: "fa-brands fa-linkedin", url: normalizeExternalUrl(data.linkdin || data.linkedin), color: "text-blue-500 hover:text-blue-800" },
            ].filter((s) => Boolean(s.url));

            return (
              <article
                key={data.id}
                className="w-full border p-6 rounded-xl bg-[#BED4CB] md:max-w-sm flex flex-col justify-between"
              >
                <h2 className="text-center font-semibold font-heading text-xl">
                  {data.blogTitle}
                </h2>

                <div className="border-b-2 border-gray-500 my-5" />

                <div className="flex flex-col gap-4 flex-grow">
                  <img
                    src={data.imageUrl}
                    alt={data.blogTitle}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-64 md:h-50 object-cover object-center rounded-xl"
                  />
                  <p className="font-heading text-lg font-bold">
                    Author:{" "}
                    <span className="font-body text-md font-normal ps-1">
                      {data.author}
                    </span>
                  </p>
                  <p className="font-heading text-lg font-bold">
                    Last Update:{" "}
                    <span className="font-body text-md font-normal ps-1">
                      {data.lastupdate}
                    </span>
                  </p>
                  <p className="font-heading text-lg font-bold line-clamp-3">
                    Description:{" "}
                    <span className="font-body text-md font-normal ps-1">
                      {data.description}
                    </span>
                  </p>
                </div>

                {websiteUrl && (
                  <div className="mt-8 flex items-center">
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8A7650] font-semibold font-body bg-transparent border-2 border-[#8A7650] px-4 py-2 rounded-full cursor-pointer group hover:text-[#562F00] hover:bg-[#8A7650] hover:border-[#562F00] transition duration-300 whitespace-nowrap"
                    >
                      Visit Website
                      <FontAwesomeIcon
                        icon="fa-solid fa-arrow-right"
                        className="ps-3 group-hover:translate-x-1 transition duration-300"
                      />
                    </a>
                  </div>
                )}

                {socialLinks.length > 0 && (
                  <>
                    <div className="border-b-2 border-gray-400 my-5" />
                    <div className="flex items-center gap-4">
                      <span className="font-heading font-bold text-lg">
                        Follow:
                      </span>
                      <div className="flex items-center gap-3">
                        {socialLinks.map((social) => (
                          <a
                            key={social.key}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${data.author} on ${social.key}`}
                          >
                            <FontAwesomeIcon
                              icon={social.icon}
                              className={`w-5 h-5 rounded-full border p-2 hover:scale-110 transition ${social.color}`}
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <Pagination
        TotalPage={TotalPage}
        currentPage={safePage}
        setCurrentPage={setCurrentPage}
      />

      <div className="border border-gray-500 mx-10 my-5" />

      {/* Conservation quotes */}
      <section aria-label="Quotes for wildlife conservation">
        <h2 className="font-heading font-bold text-3xl text-center lg:text-4xl text-[#C44A3A] py-4">
          Quotes for Wildlife Conservation
        </h2>
        {QUOTES.map((q) => (
          <div
            key={q.id}
            className="relative w-auto h-[400px] my-10 mx-5 md:mx-20 md:min-h-72"
          >
            <div
              className="absolute inset-0 w-full h-full border-2 border-gray-400 rounded-xl bg-center bg-cover"
              style={{ backgroundImage: `url('${q.bgImage}')` }}
            >
              <div className="absolute inset-0 bg-black opacity-50 rounded-xl" />
            </div>
            <div className="relative z-10 p-5 md:p-10">
              <p className="font-body text-lg text-white py-2 md:text-center">
                <FontAwesomeIcon
                  icon="fa-solid fa-quote-right"
                  className="ps-3 pb-1 rotate-y-180"
                />
                {q.quotes}
                <FontAwesomeIcon
                  icon="fa-solid fa-quote-right"
                  className="ps-3 pb-1"
                />
              </p>
              <p className="font-body font-semibold text-md text-white text-right pt-10">
                ~ {q.author}
              </p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Blog;
