package business.order;

import api.ApiException;
import business.book.Book;
import business.book.BookDao;
import business.cart.ShoppingCart;
import business.cart.ShoppingCartItem;
import business.customer.CustomerDao;
import business.customer.CustomerForm;
import business.customer.Customer;

import java.time.DateTimeException;
import java.time.YearMonth;
import java.util.Date;
import java.util.GregorianCalendar;
import java.util.List;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.concurrent.ThreadLocalRandom;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import business.JdbcUtils;
import business.BookstoreDbException;

public class DefaultOrderService implements OrderService {

	private BookDao bookDao;
	private OrderDao orderDao;
	private LineItemDao lineItemDao;

	private CustomerDao customerDao;

	public void setBookDao(BookDao bookDao) {
		this.bookDao = bookDao;
	}
	public void setOrderDao(OrderDao orderDao){ this.orderDao = orderDao;}
	public void setLineItemDao(LineItemDao lineItemDao){this.lineItemDao = lineItemDao;}

	public void setCustomerDao(CustomerDao customerDao){this.customerDao = customerDao;}

	@Override
	public OrderDetails getOrderDetails(long orderId) {
		Order order = orderDao.findByOrderId(orderId);
		Customer customer = customerDao.findByCustomerId(order.customerId());
		List<LineItem> lineItems = lineItemDao.findByOrderId(orderId);
		List<Book> books = lineItems
				.stream()
				.map(lineItem -> bookDao.findByBookId(lineItem.bookId()))
				.toList();
		return new OrderDetails(order, customer, lineItems, books);
	}

	@Override
	public long placeOrder(CustomerForm customerForm, ShoppingCart cart) {

		validateCustomer(customerForm);
		validateCart(cart);

		try (Connection connection = JdbcUtils.getConnection()) {
			Date ccExpDate = getCardExpirationDate(
					customerForm.getCcExpiryMonth(),
					customerForm.getCcExpiryYear());
			return performPlaceOrderTransaction(
					customerForm.getName(),
					customerForm.getAddress(),
					customerForm.getPhone(),
					customerForm.getEmail(),
					customerForm.getCcNumber(),
					ccExpDate, cart, connection);
		} catch (SQLException e) {
			throw new BookstoreDbException("Error during close connection for customer order", e);
		}
	}

	private Date getCardExpirationDate(String monthString, String yearString) throws ApiException.ValidationFailure {
		try {
			int month = Integer.parseInt(monthString);
			int year = Integer.parseInt(yearString);
			if (month < 1 || month > 12) {
				throw new ApiException.ValidationFailure("ccExpiryMonth", "Month must be between 1 and 12.");
			}
			return new GregorianCalendar(year, month - 1, 1).getTime();
		} catch (Exception e) {
			throw new ApiException.ValidationFailure("expDate", "An error occurred while processing the credit card expiry date. Please check month and year values.");
		}
	}
	private long performPlaceOrderTransaction(
			String name, String address, String phone,
			String email, String ccNumber, Date date,
			ShoppingCart cart, Connection connection) {
		try {
			connection.setAutoCommit(false);
			// Convert java.util.Date to java.sql.Date
			java.sql.Date sqlDate = new java.sql.Date(date.getTime());
			long customerId = customerDao.create(
					connection, name, address, phone, email,
					ccNumber, sqlDate);
			long customerOrderId = orderDao.create(
					connection,
					cart.getComputedSubtotal(),
					generateConfirmationNumber(), customerId);
			for (ShoppingCartItem item : cart.getItems()) {
				lineItemDao.create(connection, customerOrderId,
						item.getBookId(), item.getQuantity());
			}
			connection.commit();
			return customerOrderId;
		} catch (Exception e) {
			try {
				connection.rollback();
			} catch (SQLException e1) {
				throw new BookstoreDbException("Failed to roll back transaction", e1);
			}
			return 0;
		}
	}
	private int generateConfirmationNumber(){
		return ThreadLocalRandom.current().nextInt(999999999);
	}



	private void validateCustomer(CustomerForm customerForm) {

    	String name = customerForm.getName();

		if (name == null || name.equals("") || name.length() > 45 || name.length() < 4) {
			throw new ApiException.ValidationFailure("name","name field is not valid");
		}

		String address = customerForm.getAddress();
		if (address == null || address.equals("") || address.length() > 45 || address.length() < 4){
			throw new ApiException.ValidationFailure("address","address field is not valid");
		}

		String phone = customerForm.getPhone();
		if (phone == null || phone.equals("")) {
			throw new ApiException.ValidationFailure("phone","phone field is not valid");
		}
		phone = phone.replace("-", "").replace("(", "").replace(")", "").replace(" ", "");
		if (phone.length() != 10) {
			throw new ApiException.ValidationFailure("phone","phone field is not valid");
		}

		String email = customerForm.getEmail();
		if (email == null || email.equals("")) {
			throw new ApiException.ValidationFailure("email","email field is not valid");
		}
		if (!isValidEmail(email)) {
			throw new ApiException.ValidationFailure("email","email field is not valid");
		}

		String creditCard = customerForm.getCcNumber();
		if (creditCard == null || creditCard.equals("")) {
			throw new ApiException.ValidationFailure("creditCard","credit card field is not valid");
		}
		creditCard = creditCard.replace("-", "").replace(" ", "");
		if (creditCard.length() < 14 || creditCard.length() > 16) {
			throw new ApiException.ValidationFailure("credit card field is not valid");
		}


		if (customerForm.getCcExpiryMonth()== null || customerForm.getCcExpiryMonth().equals("")||customerForm.getCcExpiryYear()== null || customerForm.getCcExpiryYear().equals("")||expiryDateIsInvalid(customerForm.getCcExpiryMonth(), customerForm.getCcExpiryYear())) {
			throw new ApiException.ValidationFailure("expiryDate","Enter a valid expiration date.");
		}
		if (expiryDateIsInvalid(customerForm.getCcExpiryMonth(), customerForm.getCcExpiryYear())) {
			throw new ApiException.ValidationFailure("expiryDate","Expiry Date is invalid.");
		}
	}
	private static final String EMAIL_PATTERN ="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$";
	private static final Pattern emailPattern = Pattern.compile(EMAIL_PATTERN);

	public static boolean isValidEmail(String input) {
		Matcher matcher = emailPattern.matcher(input);
		return matcher.matches();
	}


	private boolean expiryDateIsInvalid(String ccExpiryMonth, String ccExpiryYear) {

		try {
			YearMonth currentYearMonth = YearMonth.now();
			YearMonth expiryYearMonth = YearMonth.of(Integer.parseInt(ccExpiryYear), Integer.parseInt(ccExpiryMonth));
			if (expiryYearMonth.isBefore(currentYearMonth)) {
				throw new ApiException.ValidationFailure("expDate", "Invalid credit card expiry date.");
			}
			return false;
		} catch (NumberFormatException | DateTimeException e) {
			throw new ApiException.ValidationFailure("expDate", "Invalid credit card expiry format.");
		}

	}

	private void validateCart(ShoppingCart cart) {

		if (cart.getItems().size() <= 0 || cart.getItems() == null || cart.getItems().equals("")) {
			throw new ApiException.ValidationFailure("Cart is empty.");
		}

		cart.getItems().forEach(item-> {
			if (item.getQuantity() < 1 || item.getQuantity() > 99) {
				throw new ApiException.ValidationFailure("Invalid quantity");
			}
			Book databaseBook = bookDao.findByBookId(item.getBookId());
			if ( databaseBook== null) {
				throw new ApiException.ValidationFailure("Book ID is not matching.");
			}
			else{
			if ( item.getBookForm().getPrice() != databaseBook.price()) {
				throw new ApiException.ValidationFailure("Book price is not matching.");
			}
			if (databaseBook== null || item.getBookForm().getCategoryId() != databaseBook.categoryId()) {
				throw new ApiException.ValidationFailure("Book category Id is not matching.");
			}}
			// TODO: complete the required validations
		});
	}

}
