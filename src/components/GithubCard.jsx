import axios from "axios";
import { useQuery } from "@tanstack/react-query";



const GithubCard = ({
  profileUrl,
  name,
  username,
  blog,
  bio,
  followers,
  following,
}) => {


  return (
    <div className="w-full sm:w-1/2 mx-auto mt-10 bg-gradient-to-t from-stone-800 via-violet-600 to-indigo-900 p-8 rounded-lg shadow-xl">
      {/* Profile Header Image */}
      <div className="rounded-t-lg h-32 overflow-hidden shadow-md">
        <img
          className="object-cover object-top w-full h-full"
          src={profileUrl}
          alt="Profile Background"
        />
      </div>

      {/* Profile Picture */}
      <div className="mx-auto w-36 h-36 relative -mt-16 border-4 border-white rounded-full overflow-hidden shadow-xl">
        <img
          className="object-cover object-center w-full h-full"
          src={profileUrl}
          alt="Profile"
        />
      </div>

      {/* Name, Username, and Blog */}
      <div className="text-center mt-4">
        <h2 className="font-semibold text-white text-2xl">{name}</h2>
        <p className="text-white text-xl mb-2">@{username}</p>
        <a href={blog} className="text-indigo-300 hover:underline text-lg">
          {blog}
        </a>
      </div>

      {/* Bio Section */}
      <div className="mt-4 mx-auto w-11/12 sm:w-10/12 text-center">
        <p className="bg-gray-900 text-gray-200 p-6 rounded-lg shadow-md text-lg">
          {bio}
        </p>
      </div>

      {/* Additional Info */}
      <div className="mt-6 flex justify-around text-white">
        <div className="space-y-2">
          <h3 className="font-bold text-xl">Followers</h3>
          <p className="text-2xl text-center">{followers}</p>
        </div>
        <div className="space-y-2">
          <h3 className="font-bold text-xl">Following</h3>
          <p className="text-2xl text-center">{following}</p>
        </div>
      </div>
    </div>
  );
};
export default GithubCard;
