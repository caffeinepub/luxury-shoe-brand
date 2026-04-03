import MixinStorage "blob-storage/Mixin";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Float "mo:core/Float";
import List "mo:core/List";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Blob Storage
  include MixinStorage();

  type Shoe = {
    name : Text;
    description : Text;
    price : Float;
    sizes : [Nat];
    imageUrl : Text;
  };

  // Modules for custom types
  module Shoe {
    public func compare(a : Shoe, b : Shoe) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  let shoes = Map.empty<Text, Shoe>();
  let orders = Map.empty<Text, List.List<Shoe>>();
  let reviews = Map.empty<Text, List.List<Text>>();
  let favorites = Map.empty<Principal, List.List<Text>>();
  var featuredShoes = List.empty<Text>();

  // Add a new shoe
  public shared ({ caller }) func addShoe(name : Text, description : Text, price : Float, sizes : [Nat], imageUrl : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      return;
    };
    let shoe : Shoe = {
      name;
      description;
      price;
      sizes;
      imageUrl;
    };
    shoes.add(name, shoe);
  };

  // Get all shoes
  public query ({ caller }) func getAllShoes() : async [Shoe] {
    shoes.values().toArray().sort();
  };

  // Place an order
  public shared ({ caller }) func placeOrder(shoeNames : [Text]) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      return;
    };
    let orderList = List.empty<Shoe>();
    for (name in shoeNames.values()) {
      switch (shoes.get(name)) {
        case (null) {};
        case (?shoe) { orderList.add(shoe) };
      };
    };
    orders.add(Time.now().toText(), orderList);
  };

  // Compare two shoes
  public shared ({ caller }) func compareShoes(shoeName1 : Text, shoeName2 : Text) : async Order.Order {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      return #less;
    };
    switch (shoes.get(shoeName1), shoes.get(shoeName2)) {
      case (null, _) { #less };
      case (_, null) { #greater };
      case (?shoe1, ?shoe2) { Float.compare(shoe1.price, shoe2.price) };
    };
  };

  // Add feature shoe
  public shared ({ caller }) func addFeaturedShoe(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      return;
    };
    featuredShoes.add(name);
  };

  // Remove featured shoe
  public shared ({ caller }) func removeFeaturedShoe(name : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      return;
    };
    featuredShoes := featuredShoes.filter(func(s) { s != name });
  };

  // Get featured shoes
  public query ({ caller }) func getFeaturedShoes() : async [Text] {
    featuredShoes.toArray();
  };
};
