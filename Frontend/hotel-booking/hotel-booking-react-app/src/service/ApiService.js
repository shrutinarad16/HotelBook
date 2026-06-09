import axios from "axios";

export default class ApiService {
  static BASE_URL = "http://localhost:4040";

  static getHeader() {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  //AUTHENTICATION
  //To Register a new user
  static async registerUser(registrationDetails) {
    const response = await axios.post(
      `${this.BASE_URL}/auth/register`,
      registrationDetails
    );
    return response.data;
  }

  //To Login an existing user
  static async loginUser(loginDetails) {
    const response = await axios.post(
      `${this.BASE_URL}/auth/login`,
      loginDetails
    );
    return response.data;
  }

  //USERS
  //To get all users
  static async getAllUsers() {
    const response = await axios.get(`${this.BASE_URL}/users/all`, {
      headers: this.getHeader(),
    });
    return response.data;
  }

  //To get an User Profile
  static async getUserProfile(userId) {
    const response = await axios.get(
      `${this.BASE_URL}/users/get-logged-in-profile-info`,
      { headers: this.getHeader() }
    );
    return response.data;
  }

  //To get User Bookings by UserId
  static async getUserBookingsByUserId(userId) {
    const response = await axios.get(
      `${this.BASE_URL}/users/get-user-bookings/${userId}`,
      { headers: this.getHeader() }
    );
    return response.data;
  }

  //To delete a user by Id
  static async deleteUserById(userId) {
    const response = await axios.delete(
      `${this.BASE_URL}/users/delete/${userId}`,
      { headers: this.getHeader() }
    );
    return response.data;
  }

  //ROOMS
  //Add New Room to DB
  static async addRoom(formData) {
    const result = await axios.post(`${this.BASE_URL}/rooms/add`, formData, {
      headers: {
        ...this.getHeader(),
        "Content-Type": "multipart/form-data",
      },
    });
    return result.data;
  }

  //Get All Available Rooms
  static async getAllAvailableRooms() {
    const response = await axios.get(
      `${this.BASE_URL}/rooms/all-available-rooms`
    );
    return response.data;
  }

  /* This  gets all availavle by dates rooms from the database with a given date and a room type */
  static async getAvailableRoomsByDateAndType(
    checkInDate,
    checkOutDate,
    roomType
  ) {
    const response = await axios.get(
      `${this.BASE_URL}/rooms/available-rooms-by-date-and-type`,
      {
        headers: this.getHeader(),
        params: {
          checkInDate,
          checkOutDate,
          roomType,
        },
      }
    );
    return response.data;
  }

  //Get all Room Types
  static async getAllRoomTypes() {
    const response = await axios.get(`${this.BASE_URL}/rooms/types`);
    return response.data;
  }

  //Get all Rooms
  static async getAllRooms() {
    const response = await axios.get(`${this.BASE_URL}/rooms/all`);
    return response.data;
  }

  //Get Room by Id
  static async getRoomById(roomId) {
    const response = await axios.get(
      `${this.BASE_URL}/rooms/room-by-id/${roomId}`
    );
    return response.data;
  }

  //Delete Room by Id
  static async deleteRoomById(roomId) {
    const response = await axios.delete(
      `${this.BASE_URL}/rooms/delete/${roomId}`,
      { headers: this.getHeader() }
    );
    return response.data;
  }

  //Update Room by Id
  static async updateRoomById(roomId, updatedDetails) {
    const response = await axios.put(
      `${this.BASE_URL}/rooms/update/${roomId}`,
      updatedDetails,
      {
        headers: {
          ...this.getHeader(),
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  }

  /**BOOKING */
  /* This  saves a new booking to the databse */
  static async bookRoom(roomId, userId, booking) {
    console.log("USER ID IS: " + userId);

    const response = await axios.post(
      `${this.BASE_URL}/bookings/book-room/${roomId}/${userId}`,
      booking,
      {
        headers: this.getHeader(),
      }
    );
    return response.data;
  }

  /* This  gets alll bokings from the database */
  static async getAllBookings() {
    const result = await axios.get(`${this.BASE_URL}/bookings/all`, {
      headers: this.getHeader(),
    });
    return result.data;
  }

  /* This  get booking by the cnfirmation code */
  static async getBookingByConfirmationCode(bookingCode) {
    const result = await axios.get(
      `${this.BASE_URL}/bookings/get-by-confirmation-code/${bookingCode}`
    );
    return result.data;
  }

  /* This is the  to cancel user booking */
  static async cancelBooking(bookingId) {
    const result = await axios.delete(
      `${this.BASE_URL}/bookings/cancel/${bookingId}`,
      {
        headers: this.getHeader(),
      }
    );
    return result.data;
  }

  /**AUTHENTICATION CHECKER */
  static logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }

  static isAuthenticated() {
    const token = localStorage.getItem("token");
    return !!token;
  }

  static isAdmin() {
    const role = localStorage.getItem("role");
    return role === "ADMIN";
  }

  static isUser() {
    const role = localStorage.getItem("role");
    return role === "USER";
  }
}
