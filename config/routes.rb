Rails.application.routes.draw do
  devise_for :users
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

# Webhook notification route for Adyen payment status updates
  post "/webhooks/adyen", to: "adyen_webhooks#create"

  # Defines the root path route ("/")
  root 'products#index'

  resources :products, only: [:index, :show, :new]

  resources :orders, only: [:show, :create, :validate] do
    member do
      post :pay_dropin
      get :pay_dropin
      post :pay_components
      get :pay_components
      post :apply_discount
      get :payment_result
      patch :update_session
      post :update_session

    end
  end
  
  resources :payments, only: [:new]

  resources :users,  only: [:show, :create]
end