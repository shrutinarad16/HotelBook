package com.hotelbooking.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NonNull;
import org.joda.time.LocalDate;

@Data
@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @NotNull(message = "CheckIn Date is Required")
    private LocalDate checkInDate;

    @NotNull(message = "CheckOut Date must be in Future")
    private LocalDate checkOutDate;

    //@Min(value = 1, message = "Number of adults must not be less than 1")
    private int numOfAdults;

    //@Min(value = 0, message = "Number of adults must not be less than 0")
    private int numOfChildren;

    private int totalNumOfGuest;
    private String bookingConfirmationCode;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id")
    private Room room;


    public void calculateTotalnumberOfGuests(){
        this.totalNumOfGuest = this.numOfAdults + this.numOfChildren;
    }

    public void setNumOfAdults(@Min(value = 1, message = "Number of adults must not be less than 1") int numOfAdults) {
        this.numOfAdults = numOfAdults;
        calculateTotalnumberOfGuests();
    }

    public void setNumOfChildren(@Min(value = 0, message = "Number of adults must not be less than 0") int numOfChildren) {
        this.numOfChildren = numOfChildren;
        calculateTotalnumberOfGuests();
    }

    @Override
    public String toString() {
        return "Booking{" +
                "id=" + id +
                ", checkInDate=" + checkInDate +
                ", checkOutDate=" + checkOutDate +
                ", numOfAdults=" + numOfAdults +
                ", numOfChildren=" + numOfChildren +
                ", totalNumOfGuest=" + totalNumOfGuest +
                ", bookingConfirmationCode='" + bookingConfirmationCode + '\'' +
                '}';
    }
}
