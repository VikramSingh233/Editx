const ReviewCard = ({ img, name, username, body }) => {
    return (
      <div className="w-64 p-4 border rounded-xl shadow-md bg-white dark:bg-gray-800">
        <div className="flex items-center gap-3">
          <img src={img} alt={name} className="w-10 h-10 rounded-full" />
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
              {name}
            </h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">{username}</p>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">{body}</p>
      </div>
    );
  };
  
  export default ReviewCard;  