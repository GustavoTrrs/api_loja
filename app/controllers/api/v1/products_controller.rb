class Api::V1::ProductsController < ApplicationController
  skip_before_action :verify_authenticity_token

  def create
    @product = Product.new(product_params)
    
    if @product.save
      render json: @product, status: :created
    else
      render json: { 
        errors: @product.errors.full_messages,
        details: @product.errors.details
      }, status: :unprocessable_entity
    end
  end

  private

  def product_params
    params.require(:product).permit(
      :name,
      :price,
      :description
    ).tap do |whitelisted|
      # Converte price para número se for string
      whitelisted[:price] = whitelisted[:price].to_f if whitelisted[:price].present?
    end
  end
end