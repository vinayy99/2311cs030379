import axios from "axios";

const token = "YOUR_ACCESS_TOKEN_HERE";

export async function fetchNotifications(
  page = 1,
  limit = 10,
  filter = ""
) {
  try {
    let url = `http://4.224.186.213/evaluation-service/notifications?page=${page}&limit=${limit}`;

    if (filter && filter !== "all") {
      url += `&notification_type=${filter}`;
    }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.notifications || [];
  } catch (error) {
    console.log(error);
    return [];
  }
}