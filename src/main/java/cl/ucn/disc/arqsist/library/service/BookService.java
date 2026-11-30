/*
 * Copyright (c) 2026. Arquitectura de Sistemas, DISC, UCN, Antofagasta.
 */

package cl.ucn.disc.arqsist.library.service;

import cl.ucn.disc.arqsist.library.dao.BookDao;
import cl.ucn.disc.arqsist.library.model.Book;
import cl.ucn.disc.arqsist.library.model.Page;

import java.util.List;

/**
 * Catalog service: the single owner of the books and their available copy count.
 */
public final class BookService {

    /** The largest page accepted by the catalog API. */
    public static final int MAX_PAGE_SIZE = 100;

    /**
     * The DAO of the books table.
     */
    private final BookDao dao;

    /**
     * Creates the service.
     *
     * @param dao the DAO of the books table.
     */
    public BookService(BookDao dao) {
        this.dao = dao;
    }

    /**
     * Returns every book in the catalog.
     *
     * @return the list of books, empty when there are none.
     */
    public List<Book> listAll() {
        return dao.findAll();
    }

    /**
     * Returns a page of books and the total catalog size.
     *
     * @param page the one-based page number.
     * @param size the number of books per page.
     * @return the requested page.
     * @throws IllegalArgumentException if the page or size is outside the API limits.
     */
    public Page<Book> listPage(int page, int size) {
        if (page < 1) {
            throw new IllegalArgumentException("page must be at least 1");
        }
        if (size < 1 || size > MAX_PAGE_SIZE) {
            throw new IllegalArgumentException("size must be between 1 and " + MAX_PAGE_SIZE);
        }

        long offset = (long) (page - 1) * size;
        return new Page<>(dao.listPage(offset, size), page, size, dao.count());
    }

    /**
     * Returns the book with the given id.
     *
     * @param id the book id.
     * @return the book, or null when no book has that id.
     */
    public Book findById(int id) {
        return dao.findById(id);
    }

    /**
     * Adds a book to the catalog. Every copy starts as available.
     *
     * @param book the book to add.
     * @return the stored book, with its generated id.
     */
    public Book create(Book book) {
        book.setAvailableCopies(book.getTotalCopies());
        dao.create(book);
        return book;
    }

    /**
     * Takes one copy of a book out of the available stock.
     *
     * @param bookId the book id.
     * @throws NotFoundException     if no book has that id.
     * @throws IllegalStateException if the book has no available copies.
     */
    public void borrow(int bookId) {
        Book book = dao.findById(bookId);
        if (book == null) {
            throw new NotFoundException("Book not found: " + bookId);
        }
        if (book.getAvailableCopies() <= 0) {
            throw new IllegalStateException("No available copies of book " + bookId);
        }
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        dao.update(book);
    }

    /**
     * Puts one copy of a book back into the available stock.
     *
     * @param bookId the book id.
     * @throws NotFoundException if no book has that id.
     */
    public void returnCopy(int bookId) {
        Book book = dao.findById(bookId);
        if (book == null) {
            throw new NotFoundException("Book not found: " + bookId);
        }
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        dao.update(book);
    }
}
