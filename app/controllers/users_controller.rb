class UsersController < ApplicationController
  before_action :authenticate_user!

def show
  @user = User.find_by!(id:1)
end

def create
  @user = User.new
end

  private

  def user_params
    params.require(:user).permit(:name, :email )
  end
end