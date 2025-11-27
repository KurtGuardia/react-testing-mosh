import { render, screen } from '@testing-library/react'
import ProductImageGallery from '../../src/components/ProductImageGallery'

describe('ProductImageGallery', () => {
  it('should render null if there are no image urls', () => {
    const imageUrls: string[] = []

    const { container } = render(
      <ProductImageGallery imageUrls={imageUrls} />,
    )
    expect(container).toBeEmptyDOMElement()
  })

  it('should render a list of images', () => {
    const imageUrls: string[] = [
      'www.abc.com',
      'www.xzy.com',
    ]

    render(<ProductImageGallery imageUrls={imageUrls} />)
    const images = screen.getAllByRole('img')
    expect(images).toHaveLength(2)
    imageUrls.forEach((url, index) => {
      expect(images[index]).toHaveAttribute('src', url)
    })
  })
})
