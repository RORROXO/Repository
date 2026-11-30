/*
 * Copyright (c) 2026. Arquitectura de Sistemas, DISC, UCN, Antofagasta.
 */

package cl.ucn.disc.arqsist.library.controller;

import cl.ucn.disc.arqsist.library.model.Book;
import cl.ucn.disc.arqsist.library.service.BookService;
import io.javalin.config.JavalinConfig;

/**
 * HTTP routes of the catalog: /books.
 */
public final class BookController {

    /**
     * The catalog service.
     */
    private final BookService service;

    /**
     * Creates the controller.
     *
     * @param service the catalog service.
     */
    public BookController(BookService service) {
        this.service = service;
    }

    /**
     * Registers the routes: GET /books, GET /books/{id}, and POST /books.
     *
     * @param config the Javalin configuration that receives the routes.
     */
    public void register(JavalinConfig config) {
        config.routes.get("/books", ctx -> {
            int page = intParam(ctx.queryParam("page"), 1, "page");
            int size = intParam(ctx.queryParam("size"), 20, "size");
            ctx.json(service.listPage(page, size));
        });
        config.routes.get("/books/{id}", ctx -> ctx.json(service.findById(Integer.parseInt(ctx.pathParam("id")))));
        config.routes.post("/books", ctx -> ctx.json(service.create(ctx.bodyAsClass(Book.class))));
    }

    private static int intParam(String value, int defaultValue, String name) {
        if (value == null) {
            return defaultValue;
        }
        try {
            return Integer.parseInt(value);
        } catch (NumberFormatException e) {
            throw new IllegalArgumentException(name + " must be an integer", e);
        }
    }
}
