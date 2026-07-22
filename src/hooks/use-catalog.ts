"use client";

import { useEffect, useState } from "react";
import {
  fetchBrandsClient,
  fetchCollectionsClient,
  fetchProductsClient,
} from "@/lib/data/catalog";
import type { Brand, Collection, Product } from "@/types";

export function useProducts(initial: Product[] = []) {
  const [products, setProducts] = useState<Product[]>(initial);
  const [loading, setLoading] = useState(initial.length === 0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchProductsClient()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { products, loading, error };
}

export function useBrands(initial: Brand[] = []) {
  const [brands, setBrands] = useState<Brand[]>(initial);
  useEffect(() => {
    fetchBrandsClient().then(setBrands).catch(console.error);
  }, []);
  return brands;
}

export function useCollections(initial: Collection[] = []) {
  const [collections, setCollections] = useState<Collection[]>(initial);
  useEffect(() => {
    fetchCollectionsClient().then(setCollections).catch(console.error);
  }, []);
  return collections;
}
