/*
 * Copyright (c) 2026. Arquitectura de Sistemas, DISC, UCN, Antofagasta.
 */

package cl.ucn.disc.arqsist.library;

import cl.ucn.disc.arqsist.library.dao.BookDao;
import cl.ucn.disc.arqsist.library.db.Database;
import cl.ucn.disc.arqsist.library.model.Book;
import cl.ucn.disc.arqsist.library.model.Page;
import cl.ucn.disc.arqsist.library.service.BookService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Tests the books pagination contract against an in-memory SQLite database.
 */
final class BookPaginationTest {

    private Database db;
    private BookService service;

    @BeforeEach
    void setUp() throws Exception {
        db = new Database("jdbc:sqlite::memory:");
        service = new BookService(new BookDao(db.connectionSource()));
        for (int i = 1; i <= 25; i++) {
            service.create(new Book("Book " + i, "Author " + i, "isbn-" + i, 1));
        }
    }

    @AfterEach
    void tearDown() throws Exception {
        db.connectionSource().close();
    }

    @Test
    void returnsStablePagesAndTotal() {
        Page<Book> first = service.listPage(1, 20);
        Page<Book> second = service.listPage(2, 20);

        assertEquals(1, first.page());
        assertEquals(20, first.size());
        assertEquals(25, first.total());
        assertEquals(20, first.items().size());
        assertEquals(List.of(1, 2, 3), first.items().subList(0, 3).stream().map(Book::getId).toList());

        assertEquals(2, second.page());
        assertEquals(5, second.items().size());
        assertEquals(List.of(21, 22, 23, 24, 25), second.items().stream().map(Book::getId).toList());
    }

    @Test
    void pageAfterLastIsEmptyButKeepsTotal() {
        Page<Book> page = service.listPage(3, 20);

        assertTrue(page.items().isEmpty());
        assertEquals(25, page.total());
    }

    @Test
    void rejectsInvalidPageAndSize() {
        assertThrows(IllegalArgumentException.class, () -> service.listPage(0, 20));
        assertThrows(IllegalArgumentException.class, () -> service.listPage(-1, 20));
        assertThrows(IllegalArgumentException.class, () -> service.listPage(1, 0));
        assertThrows(IllegalArgumentException.class, () -> service.listPage(1, 101));
    }
}
