import UpdateUserComp from "@/components/UpdateUserComp";
import { useLocalSearchParams } from "expo-router";
import { useSelector } from "react-redux";

const UpdateUser = () => {
  const { id } = useLocalSearchParams();
  const users = useSelector((state: any) => state.users.list);

  const specificUser = users.filter((user: any) => `${user.id}` === id)[0];

  return <UpdateUserComp specificUser={specificUser} />;
};

export default UpdateUser;
