declare module 'react-js-pagination' {
  import { ComponentType } from 'react'

  export interface PaginationProps {
    activePage: number
    itemsCountPerPage: number
    totalItemsCount: number
    pageRangeDisplayed?: number
    onChange: (pageNumber: number) => void
    innerClass?: string
    itemClass?: string
    linkClass?: string
    prevPageText?: string | JSX.Element
    nextPageText?: string | JSX.Element
    firstPageText?: string | JSX.Element
    lastPageText?: string | JSX.Element
    hideDisabled?: boolean
    hideNavigation?: boolean
    hideFirstLastPages?: boolean
    disabledClass?: string
    activeClass?: string
    activeLinkClass?: string
    linkClassFirst?: string
    linkClassPrev?: string
    linkClassNext?: string
    linkClassLast?: string
    itemClassFirst?: string
    itemClassPrev?: string
    itemClassNext?: string
    itemClassLast?: string
  }

  const Pagination: ComponentType<PaginationProps>
  export default Pagination
}

