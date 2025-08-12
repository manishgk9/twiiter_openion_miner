// import React, { use, useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { getUserTweets } from "../features/api";
// import UserTweetDetail from "../carts/UserTweetDetail";
// export default function UserProfileCard({ user }) {
//   const dispatch = useDispatch();
//   const nevigate = useNavigate();
//   const user_tweet_state = useSelector((state) => state.getUserTweet);

//   const {
//     user_id,
//     profile_image_url,
//     name,
//     screen_name,
//     is_blue_verified,
//     withheld_in_countries,
//   } = user;
//   function onTrack(user) {
//     console.log(user);
//     dispatch(getUserTweets(user.user_id));
//   }
//   return user_tweet_state.usertweetData ? (
//     <UserTweetDetail data={user_tweet_state.usertweetData} />
//   ) : (
//     <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
//       <div className="flex items-center p-4">
//         <img
//           src={profile_image_url}
//           alt={screen_name}
//           className="w-16 h-16 rounded-full object-cover"
//         />
//         <div className="ml-2 flex-col">
//           <div className="flex items-center space-x-1">
//             <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
//             {is_blue_verified && (
//               <span className="text-blue-500" title="Blue Verified">
//                 ☑️
//               </span>
//             )}
//           </div>
//           <p className="text-gray-500 text-sm mx-auto">@{screen_name}</p>
//           {withheld_in_countries?.length > 0 && (
//             <p className="text-xs text-red-500 mt-1">
//               Withheld in: {withheld_in_countries.join(", ")}
//             </p>
//           )}
//         </div>
//       </div>
//       <div className="px-4 pb-4">
//         {user_tweet_state.loading ? (
//           <button
//             disabled={user_tweet_state.loading}
//             className="w-full bg-blue-400 text-white py-2 rounded hover:bg-blue-500 transition"
//           >
//             loading..
//           </button>
//         ) : (
//           <button
//             onClick={() => onTrack(user)}
//             className="w-full bg-blue-300 text-white py-2 rounded hover:bg-blue-500 transition"
//           >
//             Track User
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useEffect } from "react";

export default function UserProfileCard({ user, onTrack }) {
  const {
    user_id,
    profile_image_url,
    name,
    screen_name,
    is_blue_verified,
    withheld_in_countries,
  } = user;

  return (
    <div className="max-w-sm bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center p-4">
        <img
          src={profile_image_url}
          alt={screen_name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div className="ml-2 flex-col">
          <div className="flex items-center space-x-1">
            <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
            {is_blue_verified && (
              <span className="text-blue-500" title="Blue Verified">
                ☑️
              </span>
            )}
          </div>
          <p className="text-gray-500 text-sm">@{screen_name}</p>
          {withheld_in_countries?.length > 0 && (
            <p className="text-xs text-red-500 mt-1">
              Withheld in: {withheld_in_countries.join(", ")}
            </p>
          )}
        </div>
      </div>
      <div className="px-4 pb-4">
        <button
          onClick={() => onTrack(user)}
          className="w-full bg-blue-300 text-white py-2 rounded hover:bg-blue-500 transition"
        >
          Track User
        </button>
      </div>
    </div>
  );
}
