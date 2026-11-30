/*
 * Copyright (c) 2026. Arquitectura de Sistemas, DISC, UCN, Antofagasta.
 */

package cl.ucn.disc.arqsist.library.model;

import java.util.List;

/**
 * A page of results and its position in the complete result set.
 *
 * @param items the items on this page.
 * @param page  the one-based page number.
 * @param size  the requested page size.
 * @param total the total number of items in the result set.
 * @param <T>   the item type.
 */
public record Page<T>(List<T> items, int page, int size, long total) {
}
