import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Shoe } from "../backend.d";
import { useActor } from "./useActor";

export function useAllShoes() {
  const { actor, isFetching } = useActor();
  return useQuery<Shoe[]>({
    queryKey: ["shoes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllShoes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useFeaturedShoes() {
  const { actor, isFetching } = useActor();
  const shoesQuery = useAllShoes();

  const featuredNamesQuery = useQuery<string[]>({
    queryKey: ["featuredShoeNames"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedShoes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });

  const allShoes = shoesQuery.data ?? [];
  const featuredNames = featuredNamesQuery.data ?? [];

  let featuredShoes: Shoe[];
  if (featuredNames.length > 0) {
    const byName = new Map(allShoes.map((s) => [s.name, s]));
    featuredShoes = featuredNames
      .map((name) => byName.get(name))
      .filter((s): s is Shoe => !!s)
      .slice(0, 6);
    // If fewer than 6 featured, pad with remaining shoes
    if (featuredShoes.length < 6) {
      const featuredSet = new Set(featuredShoes.map((s) => s.name));
      const extras = allShoes.filter((s) => !featuredSet.has(s.name));
      featuredShoes = [...featuredShoes, ...extras].slice(0, 6);
    }
  } else {
    featuredShoes = allShoes.slice(0, 6);
  }

  return {
    data: featuredShoes,
    isLoading: shoesQuery.isLoading || featuredNamesQuery.isLoading,
    isError: shoesQuery.isError || featuredNamesQuery.isError,
  };
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useAddShoe() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (shoe: {
      name: string;
      description: string;
      price: number;
      sizes: bigint[];
      imageUrl: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addShoe(
        shoe.name,
        shoe.description,
        shoe.price,
        shoe.sizes,
        shoe.imageUrl,
      );
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["shoes"] });
    },
  });
}

export function useAddFeaturedShoe() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.addFeaturedShoe(name);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["featuredShoeNames"] });
    },
  });
}

export function useRemoveFeaturedShoe() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeFeaturedShoe(name);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["featuredShoeNames"] });
    },
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (shoeNames: string[]) => {
      if (!actor) throw new Error("Not connected");
      return actor.placeOrder(shoeNames);
    },
  });
}
