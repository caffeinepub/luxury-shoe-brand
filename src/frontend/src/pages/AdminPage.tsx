import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useQuery } from "@tanstack/react-query";
import { Navigate } from "@tanstack/react-router";
import { Loader2, Plus, Star, StarOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddFeaturedShoe,
  useAddShoe,
  useAllShoes,
  useIsAdmin,
  useRemoveFeaturedShoe,
} from "../hooks/useQueries";

const UK_SIZE_OPTIONS = [6, 7, 8, 9, 10, 11, 12];

interface NewShoeForm {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  sizes: number[];
}

const EMPTY_FORM: NewShoeForm = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  sizes: [7, 8, 9, 10, 11],
};

export function AdminPage() {
  const { identity, login } = useInternetIdentity();
  const { actor, isFetching } = useActor();
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();
  const { data: shoes, isLoading: shoesLoading } = useAllShoes();

  const { data: featuredNames } = useQuery<string[]>({
    queryKey: ["featuredShoeNames"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedShoes();
    },
    enabled: !!actor && !isFetching,
  });

  const addShoeMutation = useAddShoe();
  const addFeaturedMutation = useAddFeaturedShoe();
  const removeFeaturedMutation = useRemoveFeaturedShoe();

  const [form, setForm] = useState<NewShoeForm>(EMPTY_FORM);
  const [formError, setFormError] = useState("");

  if (!identity) {
    return (
      <main className="page-enter min-h-screen bg-background flex items-center justify-center pt-20">
        <div className="text-center max-w-sm px-6">
          <h1 className="font-serif text-3xl text-charcoal mb-4">
            Admin Access
          </h1>
          <p className="text-sm font-sans text-charcoal/60 mb-8">
            Sign in to manage your store.
          </p>
          <button
            type="button"
            onClick={login}
            className="btn-gold px-10 py-3"
            data-ocid="admin.primary_button"
          >
            Sign In
          </button>
        </div>
      </main>
    );
  }

  if (adminLoading || isFetching) {
    return (
      <main className="page-enter min-h-screen bg-background pt-24">
        <div className="max-w-content mx-auto px-6 py-12">
          <Skeleton className="h-10 w-48 mb-8" />
          <div className="space-y-4">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </div>
      </main>
    );
  }

  if (!isAdmin) {
    return <Navigate to="/" />;
  }

  const handleToggleSize = (size: number) => {
    setForm((p) => ({
      ...p,
      sizes: p.sizes.includes(size)
        ? p.sizes.filter((s) => s !== size)
        : [...p.sizes, size].sort((a, b) => a - b),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.price ||
      form.sizes.length === 0
    ) {
      setFormError(
        "Please fill all required fields and select at least one size.",
      );
      return;
    }
    const price = Number.parseFloat(form.price);
    if (Number.isNaN(price) || price <= 0) {
      setFormError("Please enter a valid price.");
      return;
    }

    try {
      await addShoeMutation.mutateAsync({
        name: form.name.trim(),
        description: form.description.trim(),
        price,
        sizes: form.sizes.map(BigInt),
        imageUrl:
          form.imageUrl.trim() ||
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
      });
      toast.success(`"${form.name}" added to collection`);
      setForm(EMPTY_FORM);
    } catch {
      toast.error("Failed to add shoe. Please try again.");
    }
  };

  return (
    <main className="page-enter min-h-screen bg-background pt-20 pb-20">
      <div className="max-w-content mx-auto px-6 lg:px-8 py-12">
        <div className="mb-10">
          <p className="text-gold text-xs font-sans tracking-[0.3em] uppercase mb-2">
            Management
          </p>
          <h1 className="font-serif text-4xl text-charcoal tracking-tight">
            Store Admin
          </h1>
          <div className="gold-divider mt-3" />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {/* Add Shoe Form */}
          <div>
            <h2 className="font-serif text-2xl text-charcoal mb-6">
              Add New Shoe
            </h2>
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              data-ocid="admin.modal"
            >
              <div>
                <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                  Name *
                </Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="bg-card border-border rounded-none font-sans text-sm"
                  placeholder="Oxford Brogue"
                  data-ocid="admin.input"
                />
              </div>

              <div>
                <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                  Description *
                </Label>
                <Textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                  className="bg-card border-border rounded-none font-sans text-sm resize-none"
                  rows={4}
                  placeholder="A timeless silhouette crafted from..."
                  data-ocid="admin.textarea"
                />
              </div>

              <div>
                <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                  Price (£) *
                </Label>
                <Input
                  type="number"
                  value={form.price}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, price: e.target.value }))
                  }
                  className="bg-card border-border rounded-none font-sans text-sm"
                  placeholder="450"
                  min="0"
                  step="1"
                  data-ocid="admin.input"
                />
              </div>

              <div>
                <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-1.5 block">
                  Image URL
                </Label>
                <Input
                  value={form.imageUrl}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, imageUrl: e.target.value }))
                  }
                  className="bg-card border-border rounded-none font-sans text-sm"
                  placeholder="https://example.com/shoe.jpg"
                  data-ocid="admin.input"
                />
              </div>

              <div>
                <Label className="text-xs font-sans tracking-widest uppercase text-charcoal/60 mb-2 block">
                  Available Sizes (UK) *
                </Label>
                <div className="flex flex-wrap gap-2">
                  {UK_SIZE_OPTIONS.map((size) => (
                    <button
                      type="button"
                      key={size}
                      onClick={() => handleToggleSize(size)}
                      className={`w-11 h-11 text-sm font-sans border transition-all ${
                        form.sizes.includes(size)
                          ? "bg-charcoal text-cream border-charcoal"
                          : "border-border text-charcoal/60 hover:border-charcoal"
                      }`}
                      data-ocid={`admin.toggle.${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p
                  className="text-xs text-destructive font-sans"
                  data-ocid="admin.error_state"
                >
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={addShoeMutation.isPending}
                className="btn-gold flex items-center gap-2 px-8 py-3"
                data-ocid="admin.submit_button"
              >
                {addShoeMutation.isPending ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
                {addShoeMutation.isPending ? "Adding..." : "Add to Collection"}
              </button>
            </form>
          </div>

          {/* Existing Shoes */}
          <div>
            <h2 className="font-serif text-2xl text-charcoal mb-6">
              Manage Collection
            </h2>
            {shoesLoading ? (
              <div className="space-y-3" data-ocid="admin.loading_state">
                {[0, 1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-20 w-full" />
                ))}
              </div>
            ) : (shoes ?? []).length === 0 ? (
              <div
                className="text-center py-12 bg-card border border-border"
                data-ocid="admin.empty_state"
              >
                <p className="font-serif text-charcoal/40">
                  No shoes in collection yet.
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {(shoes ?? []).map((shoe, index) => {
                  const isFeatured = (featuredNames ?? []).includes(shoe.name);
                  return (
                    <li
                      key={shoe.name}
                      className="flex items-center gap-4 bg-card p-4 border border-border"
                      data-ocid={`admin.item.${index + 1}`}
                    >
                      <div className="w-12 h-12 flex-shrink-0 overflow-hidden">
                        <img
                          src={shoe.imageUrl}
                          alt={shoe.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-sm text-charcoal truncate">
                          {shoe.name}
                        </p>
                        <p className="text-xs font-sans text-muted-foreground">
                          £{shoe.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            if (isFeatured) {
                              await removeFeaturedMutation.mutateAsync(
                                shoe.name,
                              );
                              toast.success("Removed from featured");
                            } else {
                              await addFeaturedMutation.mutateAsync(shoe.name);
                              toast.success("Marked as featured");
                            }
                          } catch {
                            toast.error("Failed to update featured status");
                          }
                        }}
                        title={
                          isFeatured
                            ? "Remove from featured"
                            : "Mark as featured"
                        }
                        className={`p-2 rounded transition-colors ${
                          isFeatured
                            ? "text-gold hover:text-charcoal"
                            : "text-charcoal/30 hover:text-gold"
                        }`}
                        data-ocid={`admin.toggle.${index + 1}`}
                      >
                        {isFeatured ? (
                          <Star size={16} fill="currentColor" />
                        ) : (
                          <StarOff size={16} />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
