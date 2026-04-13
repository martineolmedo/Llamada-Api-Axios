const UserCard = ({ user }) => {
  return (
    <div className="bg-white rounded-2xl cursor-pointer shadow-md p-5 text-center hover:scale-105 transition-transform duration-200">
      <img
        src={`https://robohash.org/${user.id}?size=150x150`}
        alt={user.name}
        className="w-24 h-24 mx-auto rounded-full mb-4"
      />

      <h2 className="text-lg font-semibold text-gray-800">
        {user.name}
      </h2>

      <p className="text-sm text-gray-500">@{user.username}</p>

      <div className="mt-3 space-y-1 text-sm text-gray-600">
        <p><span className="font-medium">Email:</span> {user.email}</p>
        <p><span className="font-medium">Tel:</span> {user.phone}</p>
        <p><span className="font-medium">Web:</span> {user.website}</p>
        <p><span className="font-medium">Empresa:</span> {user.company.name}</p>
      </div>
    </div>
  );
};

export default UserCard;